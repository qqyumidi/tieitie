import { NextResponse } from "next/server";
import { addDesign, readStore } from "@/lib/store";

export async function GET() {
  const store = await readStore();
  return NextResponse.json({ designs: store.designs });
}

export async function POST(req: Request) {
  const body = await req.json();
  const { templateId, assetId, name, title } = body as {
    templateId?: string;
    assetId?: string;
    name?: string;
    title?: string;
  };

  if (!templateId || !assetId) {
    return NextResponse.json(
      { error: "缺少模板或素材" },
      { status: 400 }
    );
  }

  const design = await addDesign({
    templateId,
    assetId,
    name: name || "未命名设计",
    title,
  });

  return NextResponse.json({ design });
}
