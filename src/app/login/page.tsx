"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { BRAND } from "@/lib/seed";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("demo");
  const [password, setPassword] = useState("demo123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "登录失败");
        return;
      }
      router.push("/studio");
      router.refresh();
    } catch {
      setError("网络异常，请重试");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-16 h-[28rem] w-[28rem] rounded-full bg-[rgba(212,180,131,0.07)] blur-[100px]" />
        <div className="absolute -right-20 bottom-0 h-[24rem] w-[24rem] rounded-full bg-[rgba(100,120,140,0.06)] blur-[90px]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="fade-in relative w-full max-w-[420px]">
        <div className="mb-12 text-center">
          <p className="eyebrow mb-4">{BRAND.category}</p>
          <h1 className="font-display text-6xl tracking-[0.08em] text-[var(--text)]">
            {BRAND.name}
          </h1>
          <div className="mx-auto mt-6 h-px w-16 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent" />
          <p className="mt-6 font-display text-xl tracking-[0.1em] text-[var(--accent)]">
            {BRAND.slogan}
          </p>
          <p className="mt-3 text-sm tracking-wide text-[var(--text-muted)]">
            贴纸与卡片 · 从创意到印刷
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          className="surface rounded-[var(--radius-lg)] p-8 sm:p-9"
        >
          <label className="mb-5 block">
            <span className="mb-2.5 block text-[11px] tracking-[0.18em] text-[var(--text-muted)]">
              账号
            </span>
            <input
              className="field"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
            />
          </label>
          <label className="mb-6 block">
            <span className="mb-2.5 block text-[11px] tracking-[0.18em] text-[var(--text-muted)]">
              密码
            </span>
            <input
              className="field"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </label>

          {error ? (
            <p className="mb-4 text-sm text-[var(--danger)]">{error}</p>
          ) : (
            <p className="mb-4 text-[11px] tracking-wider text-[var(--text-muted)]">
              演示账号已预填：demo / demo123
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary w-full"
          >
            {loading ? "进入中…" : "进入首页"}
          </button>
        </form>
      </div>
    </div>
  );
}
