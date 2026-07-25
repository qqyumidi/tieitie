import { spawn } from "child_process";
import path from "path";
import { promises as fs } from "fs";
import { randomUUID } from "crypto";
import { UPLOAD_DIR } from "./store";

const CODEX_HOME = process.env.CODEX_HOME || path.join(process.env.HOME || "", ".codex");

const CODEX_IMAGE_GEN_PY = path.join(
  CODEX_HOME,
  "skills/.system/imagegen/scripts/image_gen.py"
);

const NANO_BANANA_SCRIPT =
  process.env.NANO_BANANA_SCRIPT ||
  path.join(
    process.env.HOME || "",
    ".cursor/skills/nano-banana-pro/scripts/generate_image.py"
  );

/** Prefer ChatGPT-auth Codex image CLI (no OPENAI_API_KEY needed). */
const CODEX_IMAGEGEN_BIN =
  process.env.CODEX_IMAGEGEN_BIN ||
  path.join(process.env.HOME || "", ".local/bin/codex-imagegen");

function run(
  cmd: string,
  args: string[],
  cwd: string,
  envExtra?: Record<string, string>
): Promise<{ code: number; stdout: string; stderr: string }> {
  return new Promise((resolve) => {
    const homeBin = path.join(process.env.HOME || "", ".local/bin");
    const pathEnv = [homeBin, process.env.PATH || ""].join(path.delimiter);
    const child = spawn(cmd, args, {
      cwd,
      env: { ...process.env, PATH: pathEnv, ...envExtra },
      shell: false,
    });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (d) => (stdout += d.toString()));
    child.stderr.on("data", (d) => (stderr += d.toString()));
    child.on("close", (code) =>
      resolve({ code: code ?? 1, stdout, stderr })
    );
    child.on("error", (err) =>
      resolve({ code: 1, stdout, stderr: err.message })
    );
  });
}

async function fileExists(p: string) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function demoFallback(
  prompt: string,
  inputImagePath?: string
): Promise<{ url: string; mode: "demo"; detail: string }> {
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  const id = randomUUID();

  if (inputImagePath) {
    const ext = path.extname(inputImagePath) || ".png";
    const copyName = `ai-demo-${id}${ext}`;
    await fs.copyFile(inputImagePath, path.join(UPLOAD_DIR, copyName));
    return {
      url: `/uploads/${copyName}`,
      mode: "demo",
      detail: "演示回退：已用原图作为结果",
    };
  }

  const filename = `ai-demo-${id}.svg`;
  const label = prompt.slice(0, 48).replace(/[<>&]/g, "") || "AI Draft";
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1a1a1c"/>
      <stop offset="100%" stop-color="#2a2620"/>
    </linearGradient>
  </defs>
  <rect width="1024" height="1024" fill="url(#g)"/>
  <circle cx="512" cy="420" r="160" fill="none" stroke="#c8a96e" stroke-width="3" opacity="0.7"/>
  <text x="512" y="440" text-anchor="middle" fill="#c8a96e" font-family="Georgia, serif" font-size="42">贴贴</text>
  <text x="512" y="720" text-anchor="middle" fill="#a39e94" font-family="sans-serif" font-size="28">${label}</text>
  <text x="512" y="770" text-anchor="middle" fill="#6b6760" font-family="sans-serif" font-size="18">Demo mode</text>
</svg>`;
  await fs.writeFile(path.join(UPLOAD_DIR, filename), svg, "utf-8");
  return {
    url: `/uploads/${filename}`,
    mode: "demo",
    detail: "演示回退：未配置可用生图通道",
  };
}

/** Path 1: Codex ChatGPT image backend via codex-imagegen CLI */
async function viaCodexImagegen(options: {
  prompt: string;
  inputImagePath?: string;
  outAbs: string;
}): Promise<{ ok: true } | { ok: false; detail: string }> {
  const { prompt, inputImagePath, outAbs } = options;

  // Prefer installed binary; fall back to uvx from GitHub
  const tryCmds: Array<{ cmd: string; prefix: string[] }> = [
    { cmd: CODEX_IMAGEGEN_BIN, prefix: [] },
    {
      cmd: "uvx",
      prefix: [
        "--from",
        "git+https://github.com/jdmnk/codex-imagegen-cli@main",
        "codex-imagegen",
      ],
    },
  ];

  let lastDetail = "Codex imagegen 不可用";

  for (const entry of tryCmds) {
    const args = [...entry.prefix];
    if (inputImagePath) {
      args.push(
        "edit",
        "--image",
        inputImagePath,
        "--prompt",
        prompt,
        "--out",
        outAbs,
        "--size",
        "1024x1024",
        "--quality",
        "medium",
        "--force"
      );
    } else {
      args.push(
        "generate",
        "--prompt",
        prompt,
        "--out",
        outAbs,
        "--size",
        "1024x1024",
        "--quality",
        "medium",
        "--force"
      );
    }

    const result = await run(entry.cmd, args, process.cwd());
    if (result.code === 0 && (await fileExists(outAbs))) {
      return { ok: true };
    }
    lastDetail =
      result.stderr.trim() ||
      result.stdout.trim() ||
      `${entry.cmd} 失败 (code ${result.code})`;
    // If binary missing, try next
    if (/ENOENT|not found|No such file/i.test(lastDetail)) continue;
    // Auth/network errors: still try next, then fall through
  }

  return { ok: false, detail: lastDetail };
}

/** Path 2: Official Codex image_gen.py (needs OPENAI_API_KEY) */
async function viaCodexApiScript(options: {
  prompt: string;
  inputImagePath?: string;
  outAbs: string;
}): Promise<{ ok: true } | { ok: false; detail: string }> {
  if (!process.env.OPENAI_API_KEY) {
    return { ok: false, detail: "未设置 OPENAI_API_KEY" };
  }
  if (!(await fileExists(CODEX_IMAGE_GEN_PY))) {
    return { ok: false, detail: "未找到 Codex image_gen.py" };
  }

  const { prompt, inputImagePath, outAbs } = options;
  const args = [
    "run",
    CODEX_IMAGE_GEN_PY,
    inputImagePath ? "edit" : "generate",
    "--prompt",
    prompt,
    "--out",
    outAbs,
    "--size",
    "1024x1024",
    "--quality",
    "medium",
    "--force",
    "--no-augment",
  ];
  if (inputImagePath) {
    args.push("--image", inputImagePath);
  }

  const result = await run("uv", args, process.cwd());
  if (result.code === 0 && (await fileExists(outAbs))) {
    return { ok: true };
  }
  return {
    ok: false,
    detail:
      result.stderr.trim() ||
      result.stdout.trim() ||
      "Codex image_gen.py 调用失败",
  };
}

/** Path 3: Gemini Nano Banana (optional) */
async function viaGemini(options: {
  prompt: string;
  inputImagePath?: string;
  outRel: string;
}): Promise<{ ok: true } | { ok: false; detail: string }> {
  if (!process.env.GEMINI_API_KEY) {
    return { ok: false, detail: "未设置 GEMINI_API_KEY" };
  }
  if (!(await fileExists(NANO_BANANA_SCRIPT))) {
    return { ok: false, detail: "未找到 Nano Banana 脚本" };
  }

  const args = [
    "run",
    NANO_BANANA_SCRIPT,
    "--prompt",
    options.prompt,
    "--filename",
    options.outRel,
    "--resolution",
    "1K",
  ];
  if (options.inputImagePath) {
    args.push("--input-image", options.inputImagePath);
  }

  const result = await run("uv", args, process.cwd());
  const outAbs = path.join(process.cwd(), options.outRel);
  if (result.code === 0 && (await fileExists(outAbs))) {
    return { ok: true };
  }
  return {
    ok: false,
    detail:
      result.stderr.trim() ||
      result.stdout.trim() ||
      "Gemini 生图失败",
  };
}

export async function generateImage(options: {
  prompt: string;
  inputImagePath?: string;
}): Promise<{
  url: string;
  mode: "codex" | "gemini" | "demo";
  detail?: string;
}> {
  const { prompt, inputImagePath } = options;
  await fs.mkdir(UPLOAD_DIR, { recursive: true });

  const filename = `ai-${randomUUID()}.png`;
  const outAbs = path.join(UPLOAD_DIR, filename);
  const outRel = path.join("public", "uploads", filename);
  const url = `/uploads/${filename}`;

  // 1) Local Codex via ChatGPT auth (preferred)
  const codexChat = await viaCodexImagegen({
    prompt,
    inputImagePath,
    outAbs,
  });
  if (codexChat.ok) {
    return { url, mode: "codex", detail: "已通过本地 Codex（ChatGPT 登录）生成" };
  }

  // 2) Codex official Images API script
  const codexApi = await viaCodexApiScript({
    prompt,
    inputImagePath,
    outAbs,
  });
  if (codexApi.ok) {
    return { url, mode: "codex", detail: "已通过 Codex image_gen.py 生成" };
  }

  // 3) Gemini fallback
  const gemini = await viaGemini({
    prompt,
    inputImagePath,
    outRel,
  });
  if (gemini.ok) {
    return { url, mode: "gemini", detail: "Codex 不可用，已回退 Gemini" };
  }

  // 4) Demo fallback
  const demo = await demoFallback(prompt, inputImagePath);
  return {
    ...demo,
    detail: [
      "Codex / Gemini 均不可用，已使用演示回退",
      `Codex: ${codexChat.detail}`,
      codexApi.detail !== "未设置 OPENAI_API_KEY" ? `API: ${codexApi.detail}` : null,
      gemini.detail !== "未设置 GEMINI_API_KEY" ? `Gemini: ${gemini.detail}` : null,
    ]
      .filter(Boolean)
      .join(" · "),
  };
}
