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
      <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[rgba(10,9,8,0.72)] backdrop-blur-2xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
          <Link href="/studio" className="group flex min-w-0 items-baseline gap-3.5">
            <span className="font-display text-[1.65rem] leading-none tracking-[0.06em] text-[var(--text)] transition duration-300 group-hover:text-[var(--accent)]">
              {BRAND.name}
            </span>
            <span className="hidden min-w-0 flex-col border-l border-[var(--line-strong)] pl-3.5 sm:flex">
              <span className="text-[10px] tracking-[0.22em] text-[var(--text-muted)]">
                {BRAND.category}
              </span>
              <span className="mt-0.5 truncate text-[11px] tracking-[0.08em] text-[var(--accent)]/85">
                {BRAND.slogan}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {nav.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn("nav-link", active && "nav-link-active")}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={logout}
            className="btn btn-ghost !px-3 !py-1.5 text-[11px]"
          >
            退出
          </button>
        </div>

        <div className="flex gap-5 overflow-x-auto border-t border-[var(--line)] px-6 py-2.5 md:hidden">
          {nav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "nav-link shrink-0 text-xs",
                  active && "nav-link-active"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">{children}</main>

      <footer className="mt-auto border-t border-[var(--line)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-2xl tracking-[0.06em]">{BRAND.name}</p>
            <p className="mt-2 text-xs tracking-[0.14em] text-[var(--accent)]">
              {BRAND.slogan}
            </p>
          </div>
          <p className="text-[11px] tracking-[0.12em] text-[var(--text-muted)]">
            {BRAND.category} · 贴纸与卡片 · Demo
          </p>
        </div>
      </footer>
    </div>
  );
}
