import Link from "next/link";
import { readStore } from "@/lib/store";
import { templates } from "@/lib/seed";

export default async function StudioPage() {
  const store = await readStore();

  const steps = [
    {
      href: "/create",
      step: "01",
      title: "准备素材",
      desc: "直接上传原图，或按需使用 AI 优化 / 生图。",
    },
    {
      href: "/customize",
      step: "02",
      title: "模板定制",
      desc: "选择贴纸 / 卡片模板，替换主视觉元素。",
    },
    {
      href: "/order",
      step: "03",
      title: "确认下单",
      desc: "选择设计稿与数量，系统自动匹配生产资源。",
    },
    {
      href: "/orders",
      step: "04",
      title: "进度与评价",
      desc: "跟踪生产进度，交付后完成评价。",
    },
  ];

  return (
    <div className="fade-in space-y-12">
      <section className="relative overflow-hidden rounded-3xl border border-[var(--line)] px-8 py-14 sm:px-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(200,169,110,0.12),transparent_45%)]" />
        <div className="relative max-w-2xl">
          <p className="mb-4 text-xs tracking-[0.3em] text-[var(--accent)]">
            开始定制
          </p>
          <h1 className="font-display text-4xl leading-tight tracking-wide sm:text-5xl">
            为你的 IP
            <br />
            定制可落地的周边
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-[var(--text-muted)]">
            从上传素材到模板排版，再到一键下单——生产匹配由平台完成，你只需专注创意。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/create" className="btn btn-primary">
              上传素材
            </Link>
            <Link href="/order" className="btn btn-ghost">
              去下单
            </Link>
            <Link href="/gallery" className="btn btn-ghost">
              逛展厅
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "素材", value: store.assets.length, href: "/create#assets" },
          {
            label: "设计稿",
            value: store.designs.length,
            href: "/customize#designs",
          },
          { label: "订单", value: store.orders.length, href: "/orders" },
        ].map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="surface group rounded-2xl px-5 py-6 transition hover:border-[var(--accent)]"
          >
            <p className="text-xs tracking-wider text-[var(--text-muted)]">
              {item.label}
            </p>
            <p className="mt-2 font-display text-4xl text-[var(--accent)] transition group-hover:brightness-110">
              {item.value}
            </p>
            <p className="mt-3 text-[11px] tracking-wider text-[var(--text-muted)] opacity-0 transition group-hover:opacity-100">
              点击查看 →
            </p>
          </Link>
        ))}
      </section>

      <section>
        <h2 className="mb-5 font-display text-2xl tracking-wide">演示路径</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {steps.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="surface group rounded-2xl p-6 transition hover:border-[var(--accent)]"
            >
              <p className="text-xs tracking-[0.25em] text-[var(--accent)]">
                {s.step}
              </p>
              <h3 className="mt-2 text-lg group-hover:text-[var(--accent)]">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-[var(--text-muted)]">{s.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 font-display text-2xl tracking-wide">模板预览</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {templates.map((t) => (
            <div
              key={t.id}
              className="rounded-2xl border border-[var(--line)] p-4"
              style={{ background: t.bg }}
            >
              <p className="text-xs uppercase tracking-wider text-[var(--text-muted)]">
                {t.category === "sticker" ? "贴纸" : "卡片"} · {t.size}
              </p>
              <p className="mt-2" style={{ color: t.accent }}>
                {t.name}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
