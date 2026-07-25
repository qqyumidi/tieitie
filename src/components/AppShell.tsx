"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BRAND } from "@/lib/seed";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/studio", label: "首页" },
  { href: "/create", label: "准备素材" },
  { href: "/customize", label: "模板定制" },
  { href: "/orders", label: "我的订单" },
  { href: "/gallery", label: "资质" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[rgba(9,9,11,0.72)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
          <Link href="/studio" className="group flex min-w-0 items-baseline gap-3">
            <span className="font-display text-2xl tracking-[0.04em] text-[var(--text)] transition group-hover:text-[var(--accent)]">
              {BRAND.name}
            </span>
            <span className="hidden min-w-0 flex-col sm:flex">
              <span className="text-xs tracking-[0.18em] text-[var(--text-muted)]">
                {BRAND.category}
              </span>
              <span className="mt-0.5 truncate text-[11px] tracking-wider text-[var(--accent)]/90">
                {BRAND.slogan}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {nav.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-sm transition",
                    active
                      ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button type="button" onClick={logout} className="btn btn-ghost !py-1.5 !px-3 text-xs">
            退出
          </button>
        </div>

        <div className="flex gap-1 overflow-x-auto border-t border-[var(--line)] px-4 py-2 md:hidden">
          {nav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "shrink-0 rounded-full px-3 py-1 text-xs",
                  active
                    ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "text-[var(--text-muted)]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">{children}</main>

      <footer className="border-t border-[var(--line)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-xl tracking-wide">{BRAND.name}</p>
            <p className="mt-1 text-xs tracking-wider text-[var(--accent)]">
              {BRAND.slogan}
            </p>
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            {BRAND.category} · 贴纸与卡片 · Demo
          </p>
        </div>
      </footer>
    </div>
  );
}
