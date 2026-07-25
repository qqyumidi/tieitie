import Image from "next/image";
import Link from "next/link";
import { caseStudies, credentials, trustStats } from "@/lib/seed";

export default function GalleryPage() {
  return (
    <div className="fade-in space-y-14">
      <header className="relative overflow-hidden rounded-3xl border border-[var(--line)] px-8 py-12 sm:px-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(200,169,110,0.12),transparent_50%)]" />
        <div className="relative max-w-2xl">
          <p className="mb-4 text-xs tracking-[0.3em] text-[var(--accent)]">
            展厅
          </p>
          <h1 className="font-display text-4xl tracking-wide sm:text-5xl">
            看得见的品质
            <br />
            与可核对的承诺
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-[var(--text-muted)]">
            贴贴连接创作者与印刷落地。在这里浏览经典合作案例与平台资质说明，挑选适合你的定制方向。
          </p>
        </div>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {trustStats.map((s) => (
          <div key={s.label} className="surface rounded-2xl px-5 py-6">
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
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl tracking-wide">经典案例</h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              真实风格的演示案例，展示贴纸与卡片从创意到交付的落地效果。
            </p>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {caseStudies.map((c) => (
            <article
              key={c.id}
              className="surface group overflow-hidden rounded-2xl transition hover:border-[var(--accent)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-black/40">
                <Image
                  src={c.image}
                  alt={c.title}
                  fill
                  unoptimized
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
                <span
                  className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/45 px-3 py-1 text-[11px] backdrop-blur"
                  style={{ color: c.accent }}
                >
                  {c.category}
                </span>
              </div>
              <div className="space-y-3 p-5">
                <div>
                  <h3 className="text-base">{c.title}</h3>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    {c.client}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                  {c.summary}
                </p>
                <p className="text-sm" style={{ color: c.accent }}>
                  {c.result}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {c.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[var(--line)] px-2 py-0.5 text-[10px] text-[var(--text-muted)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-5">
        <div>
          <h2 className="font-display text-2xl tracking-wide">平台资质与承诺</h2>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            Demo 展示用说明文本，对应真实业务中可公开的合作与服务标准。
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {credentials.map((c, i) => (
            <div key={c.id} className="surface rounded-2xl p-6">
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
            上传素材
          </Link>
          <Link href="/customize" className="btn btn-ghost">
            去模板定制
          </Link>
        </div>
      </section>
    </div>
  );
}
