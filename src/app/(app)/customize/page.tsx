"use client";

import { useEffect, useId, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { templates } from "@/lib/seed";
import type { Asset, Design } from "@/lib/types";
import { cn } from "@/lib/utils";
import { EmptyState } from "@/components/EmptyState";
import { SceneShowcase } from "@/components/SceneShowcase";

export default function CustomizePage() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [designs, setDesigns] = useState<Design[]>([]);
  const [templateId, setTemplateId] = useState(templates[0].id);
  const [assetId, setAssetId] = useState<string>("");
  const [title, setTitle] = useState("限定周边");
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [lastSavedId, setLastSavedId] = useState<string | null>(null);

  const template = useMemo(
    () => templates.find((t) => t.id === templateId)!,
    [templateId]
  );
  const asset = assets.find((a) => a.id === assetId);

  async function refresh(selectId?: string) {
    const res = await fetch("/api/store");
    const data = await res.json();
    setAssets(data.assets || []);
    setDesigns(data.designs || []);
    if (selectId) {
      setAssetId(selectId);
    } else if (!assetId && data.assets?.[0]) {
      setAssetId(data.assets[0].id);
    }
  }

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function onUploadOriginal(file: File | null) {
    if (!file) return;
    setUploading(true);
    setMessage("");
    try {
      const form = new FormData();
      form.set("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || "上传失败");
        return;
      }
      await refresh(data.asset.id);
      setMessage("原图已上传并选中");
    } catch {
      setMessage("上传失败");
    } finally {
      setUploading(false);
    }
  }

  async function saveDesign() {
    if (!assetId) {
      setMessage("请先上传或选择一张素材图");
      return;
    }
    setSaving(true);
    setMessage("");
    try {
      const res = await fetch("/api/designs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          templateId,
          assetId,
          title,
          name: name || `${template.name} · ${title}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || "保存失败");
        return;
      }
      setLastSavedId(data.design?.id || null);
      setMessage("设计已保存");
      await refresh();
    } catch {
      setMessage("保存失败");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fade-in space-y-10">
      <header>
        <p className="eyebrow">定制</p>
        <h1 className="mt-3 font-display text-4xl tracking-[0.06em]">模板定制</h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
          选择贴纸或卡片模板，替换主视觉与标题文字。可直接在此上传原图，并查看真实比例场景展示。
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-5">
          <div className="surface rounded-2xl p-5">
            <p className="mb-3 text-xs tracking-wider text-[var(--text-muted)]">
              选择模板
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {templates.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTemplateId(t.id)}
                  className={cn(
                    "rounded-xl border px-3 py-3 text-left transition",
                    templateId === t.id
                      ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                      : "border-[var(--line)] hover:border-[var(--line-strong)]"
                  )}
                >
                  <p className="text-sm">{t.name}</p>
                  <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                    {t.category === "sticker" ? "贴纸" : "卡片"} · {t.size}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="surface rounded-2xl p-5 space-y-4">
            <label className="block">
              <span className="mb-2 block text-xs tracking-wider text-[var(--text-muted)]">
                主视觉素材
              </span>
              <input
                type="file"
                accept="image/*"
                disabled={uploading}
                className="field mb-3 file:mr-4 file:rounded-[var(--radius-sm)] file:border-0 file:bg-[var(--accent-soft)] file:px-3 file:py-1 file:text-[var(--accent)]"
                onChange={(e) => {
                  const f = e.target.files?.[0] || null;
                  onUploadOriginal(f);
                  e.target.value = "";
                }}
              />
              {uploading && (
                <p className="mb-3 text-xs text-[var(--text-muted)]">
                  原图上传中…
                </p>
              )}
              {assets.length === 0 ? (
                <EmptyState
                  title="还没有素材"
                  description="可在上方直接上传原图，或先去准备素材。"
                  actionHref="/create"
                  actionLabel="去准备素材"
                />
              ) : (
                <div className="grid grid-cols-3 gap-2.5">
                  {assets.map((a) => {
                    const selected = assetId === a.id;
                    return (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => setAssetId(a.id)}
                        className={cn(
                          "relative aspect-square overflow-hidden rounded-xl transition duration-200",
                          selected
                            ? "scale-[1.03] outline outline-[3px] outline-[var(--accent)] outline-offset-2 ring-4 ring-[var(--accent)]/40"
                            : "opacity-55 outline outline-1 outline-[var(--line)] hover:opacity-85"
                        )}
                        title={a.source === "upload" ? "原图" : "AI"}
                        aria-pressed={selected}
                      >
                        <Image
                          src={a.url}
                          alt={a.name}
                          fill
                          unoptimized
                          className={cn(
                            "object-cover transition",
                            selected ? "brightness-110" : "brightness-75"
                          )}
                        />
                        {!selected && (
                          <span className="absolute inset-0 bg-black/35" />
                        )}
                        <span
                          className={cn(
                            "absolute bottom-1 left-1 rounded px-1.5 py-0.5 text-[9px]",
                            selected
                              ? "bg-[var(--accent)] text-[#111]"
                              : "bg-black/60 text-[var(--text-muted)]"
                          )}
                        >
                          {a.source === "upload" ? "原图" : "AI"}
                        </span>
                        {selected && (
                          <>
                            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(200,169,110,0.55)] to-transparent pt-8 pb-1 text-center text-[10px] font-semibold tracking-wider text-[#111]">
                              已选中
                            </span>
                            <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-[4px] bg-[var(--accent)] text-[10px] font-bold text-[#1a150f] shadow-[0_2px_8px_rgba(0,0,0,0.45)]">
                              ✓
                            </span>
                          </>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </label>

            <label className="block">
              <span className="mb-2 block text-xs tracking-wider text-[var(--text-muted)]">
                标题文字
              </span>
              <input
                className="field"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-xs tracking-wider text-[var(--text-muted)]">
                设计名称
              </span>
              <input
                className="field"
                placeholder={`${template.name} · ${title}`}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={saving || !assetId}
                onClick={saveDesign}
                className="btn btn-primary"
              >
                {saving ? "保存中…" : "保存设计"}
              </button>
              {(lastSavedId || designs.length > 0) && (
                <Link
                  href={
                    lastSavedId
                      ? `/order?designId=${lastSavedId}`
                      : "/order"
                  }
                  className="btn btn-ghost"
                >
                  去确认下单
                </Link>
              )}
            </div>
            {message && (
              <p className="text-sm text-[var(--text-muted)]">{message}</p>
            )}
            {lastSavedId && (
              <div className="surface rounded-[var(--radius-md)] border-[rgba(212,180,131,0.28)] p-4">
                <p className="text-sm tracking-wide">设计已保存，可以下单了</p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  选择数量后提交，系统会自动匹配生产资源。
                </p>
                <Link
                  href={`/order?designId=${lastSavedId}`}
                  className="btn btn-primary mt-4"
                >
                  去确认下单
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="surface flex items-center justify-center rounded-2xl p-8">
          <TemplatePreview
            shape={template.shape}
            accent={template.accent}
            bg={template.bg}
            title={title}
            assetUrl={asset?.url}
            sizeLabel={template.size}
          />
        </div>
      </div>

      <SceneShowcase
        template={template}
        assetUrl={asset?.url}
        title={title}
      />

      <section id="designs">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow mb-2">设计稿</p>
            <h2 className="font-display text-2xl tracking-[0.06em]">
              已保存设计
            </h2>
          </div>
          {designs.length > 0 && (
            <Link href="/order" className="btn btn-primary">
              去确认下单
            </Link>
          )}
        </div>
        {designs.length === 0 ? (
          <EmptyState
            title="还没有设计稿"
            description="选好模板与素材后保存，设计稿会出现在这里。"
          />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {designs.map((d) => {
              const t = templates.find((x) => x.id === d.templateId);
              const a = assets.find((x) => x.id === d.assetId);
              return (
                <div
                  key={d.id}
                  className="surface flex items-center gap-4 rounded-[var(--radius-md)] p-4"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-black/40">
                    {a && (
                      <Image
                        src={a.url}
                        alt=""
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm tracking-wide">{d.name}</p>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">
                      {t?.name} · {d.title || "—"}
                    </p>
                    <Link
                      href={`/order?designId=${d.id}`}
                      className="mt-3 inline-flex text-[11px] tracking-[0.14em] text-[var(--accent)] transition hover:opacity-80"
                    >
                      下单此稿 →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

function TemplatePreview({
  shape,
  accent,
  bg,
  title,
  assetUrl,
  sizeLabel,
}: {
  shape: "circle" | "diecut" | "portrait" | "square";
  accent: string;
  bg: string;
  title: string;
  assetUrl?: string;
  sizeLabel: string;
}) {
  const showTitle = shape === "portrait" || shape === "square";

  const frameClass =
    shape === "circle"
      ? "aspect-square w-[280px] rounded-full"
      : shape === "square"
        ? "aspect-square w-[260px] rounded-2xl"
        : "aspect-[63/88] w-[240px] rounded-2xl";

  return (
    <div className="w-full max-w-sm">
      <p className="mb-4 text-center text-xs tracking-wider text-[var(--text-muted)]">
        实时预览 · {sizeLabel}
      </p>

      {shape === "diecut" ? (
        <DiecutStickerPreview assetUrl={assetUrl} accent={accent} bg={bg} />
      ) : (
        <div
          className={cn(
            "relative mx-auto overflow-hidden border border-[var(--line-strong)] shadow-[0_30px_80px_rgba(0,0,0,0.45)]",
            frameClass
          )}
          style={{ background: bg }}
        >
          <div className="absolute inset-0 flex flex-col p-5">
            <div
              className={cn(
                "relative flex-1 overflow-hidden bg-black/30",
                shape === "circle" ? "rounded-full" : "rounded-xl"
              )}
            >
              {assetUrl ? (
                <Image
                  src={assetUrl}
                  alt="art"
                  fill
                  unoptimized
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-[var(--text-muted)]">
                  选择素材
                </div>
              )}
            </div>
            {showTitle && (
              <p
                className="mt-4 text-center font-display text-xl tracking-wide"
                style={{ color: accent }}
              >
                {title || "标题"}
              </p>
            )}
          </div>
          {shape === "circle" && (
            <div className="pointer-events-none absolute inset-3 rounded-full border border-white/10" />
          )}
        </div>
      )}
    </div>
  );
}

/** Star-nebula die-cut silhouette with vinyl white border */
function DiecutStickerPreview({
  assetUrl,
  accent,
  bg,
}: {
  assetUrl?: string;
  accent: string;
  bg: string;
}) {
  const uid = useId().replace(/:/g, "");
  const clipId = `diecut-art-${uid}`;
  const vinylId = `diecut-vinyl-${uid}`;
  const glowId = `diecut-glow-${uid}`;
  const softId = `diecut-soft-${uid}`;

  // Distinctive crest: twin peaks + side flares + soft drip
  const outer =
    "M160 18 C178 18 192 28 204 42 C218 28 238 24 252 36 C268 50 272 72 266 92 C286 104 298 124 300 148 C302 176 290 198 270 214 C278 236 272 260 252 274 C236 286 214 288 196 280 C184 298 168 308 160 308 C152 308 136 298 124 280 C106 288 84 286 68 274 C48 260 42 236 50 214 C30 198 18 176 20 148 C22 124 34 104 54 92 C48 72 52 50 68 36 C82 24 102 28 116 42 C128 28 142 18 160 18 Z";
  const inner =
    "M160 38 C176 38 188 48 198 60 C210 48 228 46 240 56 C254 68 256 88 250 104 C268 116 278 134 280 154 C282 178 270 196 252 210 C260 228 254 248 238 258 C224 268 206 268 192 260 C182 276 168 284 160 284 C152 284 138 276 128 260 C114 268 96 268 82 258 C66 248 60 228 68 210 C50 196 38 178 40 154 C42 134 52 116 70 104 C64 88 66 68 80 56 C92 46 110 48 122 60 C132 48 144 38 160 38 Z";

  return (
    <div className="relative mx-auto h-[360px] w-[340px]">
      <span className="absolute left-3 top-6 h-3 w-3 border-l border-t border-[var(--accent)]/50" />
      <span className="absolute right-3 top-6 h-3 w-3 border-r border-t border-[var(--accent)]/50" />
      <span className="absolute bottom-10 left-3 h-3 w-3 border-b border-l border-[var(--accent)]/50" />
      <span className="absolute bottom-10 right-3 h-3 w-3 border-b border-r border-[var(--accent)]/50" />

      <div className="diecut-float absolute inset-x-0 top-2 flex justify-center">
        <svg
          width="300"
          height="300"
          viewBox="0 0 320 320"
          className="overflow-visible drop-shadow-[0_28px_40px_rgba(0,0,0,0.65)]"
        >
          <defs>
            <clipPath id={clipId}>
              <path d={inner} />
            </clipPath>
            <linearGradient id={vinylId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f7f3ea" />
              <stop offset="55%" stopColor="#ebe4d6" />
              <stop offset="100%" stopColor="#d9d0c0" />
            </linearGradient>
            <radialGradient id={glowId} cx="50%" cy="35%" r="60%">
              <stop offset="0%" stopColor={accent} stopOpacity="0.35" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </radialGradient>
            <filter id={softId} x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow
                dx="0"
                dy="10"
                stdDeviation="8"
                floodColor="#000"
                floodOpacity="0.45"
              />
            </filter>
          </defs>

          <ellipse cx="160" cy="168" rx="110" ry="90" fill={`url(#${glowId})`} />

          <path
            d={outer}
            fill={`url(#${vinylId})`}
            filter={`url(#${softId})`}
            stroke="rgba(200,169,110,0.35)"
            strokeWidth="1.5"
          />

          <g clipPath={`url(#${clipId})`}>
            <rect x="0" y="0" width="320" height="320" fill={bg} />
            {assetUrl ? (
              <image
                href={assetUrl}
                x="28"
                y="28"
                width="264"
                height="264"
                preserveAspectRatio="xMidYMid slice"
              />
            ) : (
              <>
                <rect x="0" y="0" width="320" height="320" fill="#151820" />
                <text
                  x="160"
                  y="168"
                  textAnchor="middle"
                  fill="#7a8699"
                  fontSize="14"
                  fontFamily="sans-serif"
                >
                  选择素材
                </text>
              </>
            )}
            <path d={inner} fill={`url(#${glowId})`} opacity="0.28" />
          </g>

          <path
            d={inner}
            fill="none"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1"
            strokeDasharray="4 5"
          />

          <g fill={accent} opacity="0.85">
            <circle cx="54" cy="86" r="2.2" />
            <circle cx="268" cy="98" r="1.8" />
            <circle cx="248" cy="248" r="2" />
            <path d="M72 230 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 z" />
            <path d="M250 68 l2.5 5.5 5.5 2.5 -5.5 2.5 -2.5 5.5 -2.5 -5.5 -5.5 -2.5 5.5 -2.5 z" />
          </g>
        </svg>
      </div>

      <div className="absolute bottom-1 left-0 right-0 text-center">
        <p className="text-[11px] tracking-wider text-[var(--text-muted)]">
          星云刀模 · 白边乙烯 · 按轮廓模切
        </p>
        <p className="mt-1 text-[10px]" style={{ color: accent }}>
          轮廓模切
        </p>
      </div>
    </div>
  );
}
