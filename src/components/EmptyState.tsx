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
    <div className="surface relative overflow-hidden rounded-2xl px-8 py-14 text-center">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,169,110,0.08),transparent_60%)]" />
      <div className="relative mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[var(--line-strong)] bg-black/30">
        <span className="font-display text-xl text-[var(--accent)]">贴</span>
      </div>
      <h3 className="relative font-display text-xl tracking-wide">{title}</h3>
      <p className="relative mx-auto mt-2 max-w-sm text-sm text-[var(--text-muted)]">
        {description}
      </p>
      {actionHref && actionLabel && (
        <Link href={actionHref} className="btn btn-primary relative mt-6">
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
