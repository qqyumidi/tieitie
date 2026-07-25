import Image from "next/image";
import { caseStudies } from "@/lib/seed";

export function CaseStudiesSection({
  eyebrow,
  title = "经典案例",
  description = "从灵感到实物的落地样本，展示贴纸与卡片的定制效果。",
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  return (
    <section className="space-y-7">
      <div>
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 className="font-display text-3xl tracking-[0.06em] sm:text-[2rem]">
          {title}
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
          {description}
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {caseStudies.map((c) => (
          <article
            key={c.id}
            className="surface group overflow-hidden rounded-[var(--radius-md)] hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-black/40">
              <Image
                src={c.image}
                alt={c.title}
                fill
                unoptimized
                className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/15" />
              <span
                className="absolute left-4 top-4 border border-white/10 bg-black/50 px-2.5 py-1 text-[10px] tracking-[0.14em] backdrop-blur-md"
                style={{ color: c.accent }}
              >
                {c.category}
              </span>
            </div>
            <div className="space-y-3 p-5">
              <div>
                <h3 className="text-[0.95rem] tracking-wide">{c.title}</h3>
                <p className="mt-1.5 text-[11px] tracking-wider text-[var(--text-muted)]">
                  {c.client}
                </p>
              </div>
              <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                {c.summary}
              </p>
              <p className="text-sm tracking-wide" style={{ color: c.accent }}>
                {c.result}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {c.tags.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
