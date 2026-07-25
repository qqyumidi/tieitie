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
    <section className="space-y-5">
      <div>
        {eyebrow && (
          <p className="mb-2 text-xs tracking-[0.3em] text-[var(--accent)]">
            {eyebrow}
          </p>
        )}
        <h2 className="font-display text-2xl tracking-wide sm:text-3xl">
          {title}
        </h2>
        <p className="mt-2 max-w-xl text-sm text-[var(--text-muted)]">
          {description}
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {caseStudies.map((c) => (
          <article
            key={c.id}
            className="surface group overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.35)]"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-black/40">
              <Image
                src={c.image}
                alt={c.title}
                fill
                unoptimized
                className="object-cover transition duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
              <span
                className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/45 px-3 py-1 text-[11px] backdrop-blur"
                style={{ color: c.accent }}
              >
                {c.category}
              </span>
            </div>
            <div className="space-y-3 p-5">
              <div>
                <h3 className="text-base tracking-wide">{c.title}</h3>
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
  );
}
