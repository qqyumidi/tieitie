import Link from "next/link";
import { readStore } from "@/lib/store";
import { templates } from "@/lib/seed";
import { statusLabel } from "@/lib/utils";
import { EmptyState } from "@/components/EmptyState";

export default async function OrdersPage() {
  const store = await readStore();

  return (
    <div className="fade-in space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">订单</p>
          <h1 className="mt-3 font-display text-4xl tracking-[0.06em]">我的订单</h1>
        </div>
        <Link href="/order" className="btn btn-ghost">
          新建订单
        </Link>
      </header>

      {store.orders.length === 0 ? (
        <EmptyState
          title="还没有订单"
          description="选好设计稿与数量后提交，订单会出现在这里，状态会自动更新。"
          actionHref="/order"
          actionLabel="去下单"
        />
      ) : (
        <div className="space-y-3">
          {store.orders.map((o) => {
            const d = store.designs.find((x) => x.id === o.designId);
            const t = templates.find((x) => x.id === d?.templateId);
            return (
              <Link
                key={o.id}
                href={`/orders/${o.id}`}
                className="surface flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-md)] p-5 transition duration-300 hover:-translate-y-0.5 hover:border-[rgba(212,180,131,0.35)] hover:shadow-[var(--shadow-lift)]"
              >
                <div>
                  <p className="text-sm tracking-wide text-[var(--accent)]">
                    订单号 {o.id}
                  </p>
                  <p className="mt-1.5 tracking-wide">{d?.name || "设计稿"}</p>
                  <p className="mt-1.5 text-xs text-[var(--text-muted)]">
                    {t?.name} · {o.quantity} 件
                  </p>
                </div>
                <span className="rounded-[var(--radius-sm)] border border-[var(--line-strong)] px-3 py-1 text-[11px] tracking-wider text-[var(--text-muted)]">
                  {statusLabel[o.status]}
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
