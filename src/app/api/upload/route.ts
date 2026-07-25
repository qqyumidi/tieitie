import { NextResponse } from "next/server";
import { addAsset, saveUploadedFile } from "@/lib/store";

export async function POST(req: Request) {
  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "请上传图片文件" }, { status: 400 });
  }

  const saved = await saveUploadedFile(file, "upload");
  const asset = await addAsset({
    id: saved.id,
    name: file.name || "上传素材",
    url: saved.url,
    source: "upload",
  });

  return NextResponse.json({ asset });
}
