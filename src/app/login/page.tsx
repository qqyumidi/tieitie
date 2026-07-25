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
    <div className="relative flex min-h-screen items-center justify-center px-6">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-[rgba(200,169,110,0.08)] blur-3xl" />
        <div className="absolute bottom-10 right-0 h-80 w-80 rounded-full bg-[rgba(140,160,180,0.06)] blur-3xl" />
      </div>

      <div className="fade-in relative w-full max-w-md">
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs tracking-[0.35em] text-[var(--accent)]">
            {BRAND.category}
          </p>
          <h1 className="font-display text-5xl tracking-wide text-[var(--text)]">
            {BRAND.name}
          </h1>
          <p className="mt-4 font-display text-lg tracking-wide text-[var(--accent)]">
            {BRAND.slogan}
          </p>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            贴纸与卡片 · 从创意到印刷
          </p>
        </div>

        <form onSubmit={onSubmit} className="surface rounded-2xl p-8">
          <label className="mb-5 block">
            <span className="mb-2 block text-xs tracking-wider text-[var(--text-muted)]">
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
            <span className="mb-2 block text-xs tracking-wider text-[var(--text-muted)]">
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
            <p className="mb-4 text-xs text-[var(--text-muted)]">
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
