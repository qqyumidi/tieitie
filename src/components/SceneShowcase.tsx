"use client";

import Image from "next/image";
import type { Template } from "@/lib/types";
import { cn } from "@/lib/utils";

type SceneId = "hand" | "phone" | "laptop";

const scenes: Array<{
  id: SceneId;
  label: string;
  bg: string;
  /** Product overlay size relative to frame */
  scale: Record<"sticker" | "card", string>;
  /** Position of product overlay */
  place: string;
  showMeasure: boolean;
}> = [
  {
    id: "hand",
    label: "手持参照",
    bg: "/scenes/scene-hand.png",
    scale: { sticker: "34%", card: "38%" },
    place: "left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2",
    showMeasure: true,
  },
  {
    id: "phone",
    label: "手机背板",
    bg: "/scenes/scene-phone.png",
    scale: { sticker: "28%", card: "32%" },
    place: "left-[50%] top-[52%] -translate-x-1/2 -translate-y-1/2",
    showMeasure: false,
  },
  {
    id: "laptop",
    label: "笔记本场景",
    bg: "/scenes/scene-laptop.png",
    scale: { sticker: "18%", card: "20%" },
    place: "left-[50%] top-[46%] -translate-x-1/2 -translate-y-1/2",
    showMeasure: false,
  },
];

const diecutClip =
  "polygon(46% 3%, 61% 6%, 73% 12%, 84% 22%, 92% 36%, 96% 52%, 93% 67%, 85% 80%, 72% 90%, 56% 96%, 39% 95%, 24% 88%, 13% 75%, 7% 58%, 6% 40%, 12% 24%, 24% 12%, 36% 5%)";

function productShapeClass(shape: Template["shape"]) {
  if (shape === "circle") return "rounded-full";
  if (shape === "portrait") return "rounded-md aspect-[63/88]";
  if (shape === "square") return "rounded-lg";
  return "";
}

export function SceneShowcase({
  template,
  assetUrl,
  title,
}: {
  template: Template;
  assetUrl?: string;
  title?: string;
}) {
  const kind = template.category === "card" ? "card" : "sticker";

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl tracking-wide">场景展示</h2>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            将当前设计放到真实比例场景中预览，含尺寸参照，便于确认实物大小。
          </p>
        </div>
        <div className="rounded-[var(--radius-sm)] border border-[var(--line-strong)] px-3 py-1.5 text-xs tracking-wider text-[var(--text-muted)]">
          {template.name} · {template.size}
          <span className="mx-2 text-[var(--line-strong)]">|</span>
          {template.sizeIn.toFixed(2)} in · {template.sizeMm} mm
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {scenes.map((scene) => (
          <article
            key={scene.id}
            className="surface overflow-hidden rounded-2xl"
          >
            <div className="relative aspect-square bg-[#f4f1ea]">
              <Image
                src={scene.bg}
                alt={scene.label}
                fill
                unoptimized
                className="object-cover"
              />

              {/* product overlay */}
              <div
                className={cn(
                  "absolute z-10 overflow-hidden shadow-[0_10px_28px_rgba(0,0,0,0.35)] ring-1 ring-black/10",
                  scene.place,
                  productShapeClass(template.shape)
                )}
                style={{
                  width: scene.scale[kind],
                  ...(template.shape === "diecut"
                    ? { clipPath: diecutClip, aspectRatio: "1 / 1" }
                    : template.shape === "portrait"
                      ? {}
                      : { aspectRatio: "1 / 1" }),
                  background: template.bg,
                }}
              >
                {assetUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={assetUrl}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[48px] items-center justify-center bg-black/40 px-2 text-center text-[10px] text-white/70">
                    选择素材后显示
                  </div>
                )}
                {(template.shape === "portrait" ||
                  template.shape === "square") &&
                  title && (
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-1.5 pb-1.5 pt-4">
                      <p
                        className="truncate text-center font-display text-[9px] tracking-wide"
                        style={{ color: template.accent }}
                      >
                        {title}
                      </p>
                    </div>
                  )}
              </div>

              {/* size callouts on hand scene */}
              {scene.showMeasure && (
                <div className="pointer-events-none absolute inset-x-6 bottom-5 z-20">
                  <div className="mx-auto flex max-w-[70%] flex-col items-center gap-1">
                    <div className="flex w-full items-center gap-2 text-[11px] font-medium text-[#111]">
                      <span className="rounded bg-white/90 px-1.5 py-0.5 shadow">
                        {template.sizeIn.toFixed(2)} in
                      </span>
                      <span className="h-px flex-1 bg-[#111]/80" />
                      <span className="rounded bg-white/90 px-1.5 py-0.5 shadow">
                        {template.sizeMm} mm
                      </span>
                    </div>
                    <p className="rounded bg-white/85 px-2 py-0.5 text-[10px] text-[#444] shadow">
                      {template.sizeHint}
                    </p>
                  </div>
                </div>
              )}
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <p className="text-sm">{scene.label}</p>
              <p className="text-[11px] text-[var(--text-muted)]">
                {template.size}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
