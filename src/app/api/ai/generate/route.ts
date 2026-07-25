import path from "path";
import { NextResponse } from "next/server";
import { generateImage } from "@/lib/ai";
import { addAsset, saveUploadedFile } from "@/lib/store";

export const maxDuration = 180;

export async function POST(req: Request) {
  const form = await req.formData();
  const prompt = String(form.get("prompt") || "").trim();
  const file = form.get("file");

  if (!prompt && !(file instanceof File)) {
    return NextResponse.json(
      { error: "请上传图片或输入提示词" },
      { status: 400 }
    );
  }

  let inputImagePath: string | undefined;
  let baseName = "AI 生成素材";

  if (file instanceof File) {
    const saved = await saveUploadedFile(file, "src");
    inputImagePath = path.join(process.cwd(), "public", saved.url.replace(/^\//, ""));
    baseName = file.name || baseName;
  }

  const finalPrompt =
    prompt ||
    "Optimize this image for premium sticker and collectible card printing: cleaner edges, richer contrast, print-ready composition.";

  const result = await generateImage({
    prompt: finalPrompt,
    inputImagePath,
  });

  const asset = await addAsset({
    name: prompt ? `AI · ${prompt.slice(0, 24)}` : `优化 · ${baseName}`,
    url: result.url,
    prompt: finalPrompt,
    source: "ai",
  });

  return NextResponse.json({
    asset,
    mode: result.mode,
    detail: result.detail,
  });
}
