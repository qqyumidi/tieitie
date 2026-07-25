import { spawn } from "child_process";
import path from "path";
import { promises as fs } from "fs";
import { randomUUID } from "crypto";
import { UPLOAD_DIR } from "./store";

const SCRIPT =
  process.env.NANO_BANANA_SCRIPT ||
  path.join(
    process.env.HOME || "",
    ".cursor/skills/nano-banana-pro/scripts/generate_image.py"
  );

function run(cmd: string, args: string[], cwd: string): Promise<{ code: number; stdout: string; stderr: string }> {
  return new Promise((resolve) => {
    const child = spawn(cmd, args, { cwd, env: process.env });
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

/** Soft demo fallback when Gemini key / uv is unavailable */
async function demoFallback(
  prompt: string,
  inputImagePath?: string
): Promise<{ url: string; mode: "demo" }> {
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  const id = randomUUID();
  const filename = `ai-demo-${id}.svg`;
  const out = path.join(UPLOAD_DIR, filename);
  const label = prompt.slice(0, 48).replace(/[<>&]/g, "") || "AI Draft";

  if (inputImagePath) {
    // Copy source as "optimized" demo result
    const ext = path.extname(inputImagePath) || ".png";
    const copyName = `ai-demo-${id}${ext}`;
    await fs.copyFile(inputImagePath, path.join(UPLOAD_DIR, copyName));
    return { url: `/uploads/${copyName}`, mode: "demo" };
  }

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
  <text x="512" y="770" text-anchor="middle" fill="#6b6760" font-family="sans-serif" font-size="18">Demo mode · set GEMINI_API_KEY for real AI</text>
</svg>`;
  await fs.writeFile(out, svg, "utf-8");
  return { url: `/uploads/${filename}`, mode: "demo" };
}

export async function generateImage(options: {
  prompt: string;
  inputImagePath?: string;
}): Promise<{ url: string; mode: "ai" | "demo"; detail?: string }> {
  const { prompt, inputImagePath } = options;
  await fs.mkdir(UPLOAD_DIR, { recursive: true });

  const hasKey = Boolean(process.env.GEMINI_API_KEY);
  let scriptExists = false;
  try {
    await fs.access(SCRIPT);
    scriptExists = true;
  } catch {
    scriptExists = false;
  }

  if (!hasKey || !scriptExists) {
    const fallback = await demoFallback(prompt, inputImagePath);
    return {
      ...fallback,
      detail: !hasKey
        ? "未检测到 GEMINI_API_KEY，已使用演示图"
        : "未找到 Nano Banana 脚本，已使用演示图",
    };
  }

  const filename = `ai-${randomUUID()}.png`;
  const outRel = path.join("public", "uploads", filename);
  const args = [
    "run",
    SCRIPT,
    "--prompt",
    prompt,
    "--filename",
    outRel,
    "--resolution",
    "1K",
  ];
  if (inputImagePath) {
    args.push("--input-image", inputImagePath);
  }

  const result = await run("uv", args, process.cwd());
  if (result.code !== 0) {
    const fallback = await demoFallback(prompt, inputImagePath);
    return {
      ...fallback,
      detail: result.stderr || result.stdout || "AI 生成失败，已回退演示图",
    };
  }

  return { url: `/uploads/${filename}`, mode: "ai" };
}
