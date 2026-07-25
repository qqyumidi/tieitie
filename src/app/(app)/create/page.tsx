"use client";

import { FormEvent, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Asset } from "@/lib/types";
import { cn } from "@/lib/utils";
import { EmptyState } from "@/components/EmptyState";

type Mode = "upload" | "ai";

export default function CreatePage() {
  const [mode, setMode] = useState<Mode>("upload");
  const [prompt, setPrompt] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [assets, setAssets] = useState<Asset[]>([]);
  const [latest, setLatest] = useState<Asset | null>(null);

  async function refresh() {
    const res = await fetch("/api/store");
    const data = await res.json();
    setAssets(data.assets || []);
  }

  useEffect(() => {
    refresh();
  }, []);

  function onFileChange(f: File | null) {
    setFile(f);
    if (preview) URL.revokeObjectURL(preview);
    setPreview(f ? URL.createObjectURL(f) : null);
  }

  function switchMode(next: Mode) {
    setMode(next);
    setMessage("");
    setFile(null);
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
    setPrompt("");
  }

  async function onUploadOriginal(e: FormEvent) {
    e.preventDefault();
    if (!file) {
      setMessage("请选择要上传的图片");
      return;
    }
    setLoading(true);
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
      setLatest(data.asset);
      setMessage("原图已入库，可直接用于模板定制");
      await refresh();
    } catch {
      setMessage("上传失败");
    } finally {
      setLoading(false);
    }
  }

  async function onGenerate(e: FormEvent) {
    e.preventDefault();
    if (!prompt.trim() && !file) {
      setMessage("请上传图片或输入提示词");
      return;
    }
    setLoading(true);
    setMessage("");
    try {
      const form = new FormData();
      if (prompt.trim()) form.set("prompt", prompt.trim());
      if (file) form.set("file", file);
      const res = await fetch("/api/ai/generate", {
        method: "POST",
        body: form,
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || "生成失败");
        return;
      }
      setLatest(data.asset);
      setMessage(
        data.mode === "codex"
          ? "已通过本地 Codex 生成"
          : data.mode === "gemini"
            ? "已通过 Gemini 生成"
            : data.detail || "演示模式已生成素材"
      );
      await refresh();
    } catch {
      setMessage("生成请求失败");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fade-in space-y-10">
      <header>
        <p className="eyebrow">素材</p>
        <h1 className="mt-3 font-display text-4xl tracking-[0.06em]">准备素材</h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
          大多数情况直接上传原图即可下单；需要时再使用 AI 优化或文生图，两者互不强制。
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => switchMode("upload")}
          className={cn(
            "rounded-[var(--radius-sm)] px-4 py-2 text-sm tracking-wide transition",
            mode === "upload"
              ? "bg-[var(--accent)] text-[#1a150f]"
              : "border border-[var(--line-strong)] text-[var(--text-muted)] hover:border-[rgba(212,180,131,0.35)] hover:text-[var(--text)]"
          )}
        >
          原图素材
        </button>
        <button
          type="button"
          onClick={() => switchMode("ai")}
          className={cn(
            "rounded-[var(--radius-sm)] px-4 py-2 text-sm tracking-wide transition",
            mode === "ai"
              ? "bg-[var(--accent)] text-[#1a150f]"
              : "border border-[var(--line-strong)] text-[var(--text-muted)] hover:border-[rgba(212,180,131,0.35)] hover:text-[var(--text)]"
          )}
        >
          AI优化素材
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        {mode === "upload" ? (
          <form
            onSubmit={onUploadOriginal}
            className="surface space-y-5 rounded-2xl p-6"
          >
            <div>
              <h2 className="font-display text-xl">原图素材</h2>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                图片将按原样保存，不做 AI 处理，可直接进入模板定制与下单。
              </p>
            </div>

            <label className="block">
              <span className="mb-2 block text-xs tracking-wider text-[var(--text-muted)]">
                选择图片
              </span>
              <input
                type="file"
                accept="image/*"
                className="field file:mr-4 file:rounded-[var(--radius-sm)] file:border-0 file:bg-[var(--accent-soft)] file:px-3 file:py-1 file:text-[var(--accent)]"
                onChange={(e) => onFileChange(e.target.files?.[0] || null)}
              />
            </label>

            {preview && (
              <div className="relative aspect-square max-w-xs overflow-hidden rounded-xl border border-[var(--line)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={preview}
                  alt="preview"
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !file}
              className="btn btn-primary"
            >
              {loading ? "上传中…" : "保存原图"}
            </button>

            {message && (
              <p className="text-sm text-[var(--text-muted)]">{message}</p>
            )}
          </form>
        ) : (
          <form
            onSubmit={onGenerate}
            className="surface space-y-5 rounded-2xl p-6"
          >
            <div>
              <h2 className="font-display text-xl">AI优化素材</h2>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                可选能力：对已有图做风格优化，或仅用提示词生成新图。优先走本地{" "}
                <code className="text-[var(--accent)]">Codex</code>
                （ChatGPT 登录）；不可用时再回退 Gemini / 演示图。
              </p>
            </div>

            <label className="block">
              <span className="mb-2 block text-xs tracking-wider text-[var(--text-muted)]">
                提示词
              </span>
              <textarea
                className="field min-h-28 resize-y"
                placeholder="例如：将角色改为赛博朋克霓虹风格，适合贴纸印刷，边缘清晰"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-xs tracking-wider text-[var(--text-muted)]">
                参考图（可选，用于图生图优化）
              </span>
              <input
                type="file"
                accept="image/*"
                className="field file:mr-4 file:rounded-[var(--radius-sm)] file:border-0 file:bg-[var(--accent-soft)] file:px-3 file:py-1 file:text-[var(--accent)]"
                onChange={(e) => onFileChange(e.target.files?.[0] || null)}
              />
            </label>

            {preview && (
              <div className="relative aspect-square max-w-xs overflow-hidden rounded-xl border border-[var(--line)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={preview}
                  alt="preview"
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <button type="submit" disabled={loading} className="btn btn-primary">
              {loading ? (
                <span className="pulse-soft">生成中…</span>
              ) : (
                "开始 AI 处理"
              )}
            </button>

            {message && (
              <p className="text-sm text-[var(--text-muted)]">{message}</p>
            )}
          </form>
        )}

        <div className="surface rounded-2xl p-6">
          <h2 className="font-display text-xl">最新素材</h2>
          {latest ? (
            <div className="mt-4 space-y-4">
              <div className="relative aspect-square overflow-hidden rounded-xl border border-[var(--line)] bg-black/40">
                <Image
                  src={latest.url}
                  alt={latest.name}
                  fill
                  unoptimized
                  className="object-contain p-2"
                />
              </div>
              <div>
                <p className="text-sm">{latest.name}</p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {latest.source === "upload" ? "原图上传" : "AI 生成"}
                </p>
              </div>
              <Link href="/customize" className="btn btn-primary">
                去模板定制
              </Link>
            </div>
          ) : (
            <p className="mt-4 text-sm text-[var(--text-muted)]">
              上传或生成后将显示在这里
            </p>
          )}
        </div>
      </div>

      <section id="assets">
        <h2 className="mb-4 font-display text-2xl">我的素材</h2>
        {assets.length === 0 ? (
          <EmptyState
            title="还没有素材"
            description="上传原图，或用 AI 优化 / 生图，素材会出现在这里。"
          />
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {assets.map((a) => (
              <div key={a.id} className="surface overflow-hidden rounded-xl">
                <div className="relative aspect-square bg-black/30">
                  <Image
                    src={a.url}
                    alt={a.name}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
                <div className="p-3">
                  <p className="truncate text-xs">{a.name}</p>
                  <p className="mt-1 text-[10px] tracking-wider text-[var(--text-muted)]">
                    {a.source === "upload" ? "原图" : "AI"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
