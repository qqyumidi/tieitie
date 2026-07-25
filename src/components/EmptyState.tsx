import Link from "next/link";

export function EmptyState({
  title,
  description,
  actionHref,
  actionLabel,
}: {
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="surface relative overflow-hidden rounded-[var(--radius-lg)] px-8 py-16 text-center">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,180,131,0.07),transparent_58%)]" />
      <div className="relative mx-auto mb-6 flex h-12 w-12 items-center justify-center border border-[var(--line-strong)] bg-black/25">
        <span className="font-display text-lg tracking-wider text-[var(--accent)]">
          贴
        </span>
      </div>
      <h3 className="relative font-display text-2xl tracking-[0.06em]">{title}</h3>
      <p className="relative mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[var(--text-muted)]">
        {description}
      </p>
      {actionHref && actionLabel && (
        <Link href={actionHref} className="btn btn-primary relative mt-7">
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
