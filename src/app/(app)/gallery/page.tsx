import Link from "next/link";
import { credentials, trustStats } from "@/lib/seed";

export default function GalleryPage() {
  return (
    <div className="fade-in space-y-14">
      <header className="relative overflow-hidden rounded-3xl border border-[var(--line)] px-8 py-12 sm:px-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(200,169,110,0.12),transparent_50%)]" />
        <div className="relative max-w-2xl">
          <p className="mb-4 text-xs tracking-[0.3em] text-[var(--accent)]">
            资质
          </p>
          <h1 className="font-display text-4xl tracking-wide sm:text-5xl">
            平台资质
            <br />
            与服务承诺
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-[var(--text-muted)]">
            了解贴贴的合作标准与品质保障。经典落地案例已放在首页，可随时回去浏览灵感。
          </p>
          <Link
            href="/studio"
            className="mt-6 inline-flex text-xs tracking-wider text-[var(--accent)] hover:underline"
          >
            查看首页经典案例 →
          </Link>
        </div>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {trustStats.map((s) => (
          <div
            key={s.label}
            className="surface rounded-2xl px-5 py-6 transition duration-300 hover:border-[var(--accent)]"
          >
            <p className="text-xs tracking-wider text-[var(--text-muted)]">
              {s.label}
            </p>
            <p className="mt-2 font-display text-3xl text-[var(--accent)]">
              {s.value}
            </p>
          </div>
        ))}
      </section>

      <section className="space-y-5">
        <div>
          <h2 className="font-display text-2xl tracking-wide">平台资质与承诺</h2>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            对应真实业务中可公开的合作与服务标准（Demo 展示文案）。
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {credentials.map((c, i) => (
            <div
              key={c.id}
              className="surface rounded-2xl p-6 transition duration-300 hover:border-[var(--accent)]"
            >
              <div className="flex items-start gap-4">
                <span className="font-display text-2xl text-[var(--accent)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-base">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {c.detail}
                  </p>
                  <p className="mt-3 text-[11px] tracking-wider text-[var(--accent)]">
                    {c.issuer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="surface rounded-2xl px-8 py-10 text-center">
        <h2 className="font-display text-2xl tracking-wide">准备好开始了吗</h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-[var(--text-muted)]">
          上传你的原图或使用模板定制，系统将自动匹配生产资源并同步进度。
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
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
