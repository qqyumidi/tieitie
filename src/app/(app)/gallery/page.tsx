import Link from "next/link";
import { credentials, trustStats } from "@/lib/seed";

export default function GalleryPage() {
  return (
    <div className="fade-in space-y-14">
      <header className="page-hero px-8 py-12 sm:px-12 sm:py-14">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(212,180,131,0.1),transparent_50%)]" />
        <div className="relative max-w-2xl">
          <p className="eyebrow mb-4">资质</p>
          <h1 className="font-display text-4xl tracking-[0.06em] sm:text-5xl">
            平台资质
            <br />
            与服务承诺
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-[var(--text-muted)]">
            了解贴贴的合作标准与品质保障。经典落地案例已放在首页，可随时回去浏览灵感。
          </p>
          <Link
            href="/studio"
            className="mt-6 inline-flex text-[11px] tracking-[0.16em] text-[var(--accent)] transition hover:opacity-80"
          >
            查看首页经典案例 →
          </Link>
        </div>
      </header>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {trustStats.map((s) => (
          <div
            key={s.label}
            className="surface rounded-[var(--radius-md)] px-5 py-6 transition duration-300 hover:border-[rgba(212,180,131,0.3)]"
          >
            <p className="text-[11px] tracking-[0.18em] text-[var(--text-muted)]">
              {s.label}
            </p>
            <p className="mt-3 font-display text-3xl tracking-wide text-[var(--accent)]">
              {s.value}
            </p>
          </div>
        ))}
      </section>

      <section className="space-y-6">
        <div>
          <p className="eyebrow mb-3">承诺</p>
          <h2 className="font-display text-3xl tracking-[0.06em]">
            平台资质与承诺
          </h2>
          <p className="mt-3 text-sm text-[var(--text-muted)]">
            对应真实业务中可公开的合作与服务标准（Demo 展示文案）。
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {credentials.map((c, i) => (
            <div
              key={c.id}
              className="surface rounded-[var(--radius-md)] p-6 transition duration-300 hover:border-[rgba(212,180,131,0.3)]"
            >
              <div className="flex items-start gap-4">
                <span className="font-display text-2xl tracking-wider text-[var(--accent)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-base tracking-wide">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {c.detail}
                  </p>
                  <p className="mt-3 text-[11px] tracking-[0.14em] text-[var(--accent)]">
                    {c.issuer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="surface rounded-[var(--radius-lg)] px-8 py-12 text-center">
        <div className="mx-auto mb-5 h-px w-12 bg-[var(--accent)]" />
        <h2 className="font-display text-3xl tracking-[0.06em]">
          准备好开始了吗
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
          上传你的原图或使用模板定制，系统将自动匹配生产资源并同步进度。
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/create" className="btn btn-primary">
            开始定制
          </Link>
          <Link href="/customize" className="btn btn-ghost">
            去模板定制
          </Link>
        </div>
      </section>
    </div>
  );
}
