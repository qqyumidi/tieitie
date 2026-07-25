import Image from "next/image";
import Link from "next/link";
import { readStore } from "@/lib/store";
import { templates } from "@/lib/seed";
import { CaseStudiesSection } from "@/components/CaseStudiesSection";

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
    <div className="fade-in space-y-16">
      <section className="page-hero px-8 py-16 sm:min-h-[440px] sm:px-12 sm:py-20">
        <Image
          src="/cases/case-nebula.png"
          alt=""
          fill
          unoptimized
          priority
          className="object-cover object-[70%_center] opacity-[0.38]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[rgba(10,9,8,0.96)] via-[rgba(10,9,8,0.78)] to-[rgba(10,9,8,0.28)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(212,180,131,0.14),transparent_45%)]" />
        <div className="relative max-w-xl">
          <div className="mb-6 h-px w-12 bg-[var(--accent)]" />
          <h1 className="font-display text-[2.75rem] leading-[1.12] tracking-[0.06em] sm:text-5xl">
            按你所需
            <br />
            生成专属创意
          </h1>
          <p className="mt-6 max-w-md text-[0.9375rem] leading-relaxed text-[var(--text-muted)]">
            上传素材、选择模板、确认下单——按需定制贴纸与卡片，生产匹配由平台完成。
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/create" className="btn btn-primary">
              开始定制
            </Link>
            <Link href="/customize" className="btn btn-ghost">
              选择模板
            </Link>
            <Link href="/gallery" className="btn btn-ghost">
              平台资质
            </Link>
          </div>
        </div>
      </section>

      <section className="fade-in-delay-1 grid gap-3 sm:grid-cols-3">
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
            className="surface group rounded-[var(--radius-md)] px-6 py-7 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]"
          >
            <p className="text-[11px] tracking-[0.22em] text-[var(--text-muted)]">
              {item.label}
            </p>
            <p className="mt-3 font-display text-4xl tracking-wide text-[var(--accent)] transition duration-300 group-hover:brightness-110">
              {item.value}
            </p>
            <p className="mt-4 text-[11px] tracking-[0.14em] text-[var(--text-muted)] opacity-0 transition duration-300 group-hover:opacity-100">
              点击查看 →
            </p>
          </Link>
        ))}
      </section>

      <div className="fade-in-delay-2">
        <CaseStudiesSection
          eyebrow="作品落地"
          title="经典案例"
          description="看看别人如何把创意做成贴纸与卡片——再开始属于你的专属定制。"
        />
      </div>

      <section>
        <div className="mb-7">
          <p className="eyebrow mb-3">流程</p>
          <h2 className="font-display text-3xl tracking-[0.06em]">开始路径</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
            四步走完从素材到下单的完整流程。
          </p>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {steps.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="surface group rounded-[var(--radius-md)] p-6 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]"
            >
              <p className="font-display text-sm tracking-[0.28em] text-[var(--accent)]">
                {s.step}
              </p>
              <h3 className="mt-3 text-lg tracking-wide transition duration-300 group-hover:text-[var(--accent)]">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {s.desc}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow mb-3">模板</p>
            <h2 className="font-display text-3xl tracking-[0.06em]">可选模板</h2>
            <p className="mt-3 text-sm text-[var(--text-muted)]">
              贴纸与卡片，点击即可进入定制。
            </p>
          </div>
          <Link
            href="/customize"
            className="text-[11px] tracking-[0.16em] text-[var(--accent)] transition hover:opacity-80"
          >
            全部模板 →
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {templates.map((t) => (
            <Link
              key={t.id}
              href="/customize"
              className="group rounded-[var(--radius-md)] border border-[var(--line)] p-5 transition duration-300 hover:-translate-y-0.5 hover:border-[rgba(212,180,131,0.35)] hover:shadow-[var(--shadow-lift)]"
              style={{ background: t.bg }}
            >
              <p className="text-[11px] tracking-[0.16em] text-[var(--text-muted)]">
                {t.category === "sticker" ? "贴纸" : "卡片"} · {t.size}
              </p>
              <p
                className="mt-4 text-base tracking-wide transition duration-300 group-hover:brightness-110"
                style={{ color: t.accent }}
              >
                {t.name}
              </p>
              <p className="mt-2 text-[11px] leading-relaxed text-[var(--text-muted)]">
                {t.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
