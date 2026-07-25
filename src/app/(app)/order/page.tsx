"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { templates } from "@/lib/seed";
import type { Asset, Design } from "@/lib/types";
import { cn } from "@/lib/utils";

const DEFAULT_QTY = 50;
const QTY_STEP = 10;

function snapQty(value: number) {
  const n = Number.isFinite(value) ? value : DEFAULT_QTY;
  const snapped = Math.round(n / QTY_STEP) * QTY_STEP;
  return Math.max(DEFAULT_QTY, snapped);
}

export default function OrderPage() {
  return (
    <Suspense
      fallback={
        <div className="fade-in py-16 text-sm text-[var(--text-muted)]">
          加载下单页…
        </div>
      }
    >
      <OrderPageInner />
    </Suspense>
  );
}

function OrderPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const prefDesignId = searchParams.get("designId") || "";
  const [designs, setDesigns] = useState<Design[]>([]);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [designId, setDesignId] = useState(prefDesignId);
  const [quantity, setQuantity] = useState(DEFAULT_QTY);
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const design = designs.find((d) => d.id === designId);
  const asset = assets.find((a) => a.id === design?.assetId);
  const template = templates.find((t) => t.id === design?.templateId);

  useEffect(() => {
    (async () => {
      const res = await fetch("/api/store");
      const data = await res.json();
      const list = (data.designs || []) as Design[];
      setDesigns(list);
      setAssets(data.assets || []);
      const preferred =
        (prefDesignId && list.find((d) => d.id === prefDesignId)?.id) ||
        list[0]?.id ||
        "";
      setDesignId(preferred);
    })();
  }, [prefDesignId]);

  async function placeOrder() {
    if (!designId) {
      setMessage("请先保存一个设计稿");
      return;
    }
    setLoading(true);
    setMessage("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          designId,
          quantity,
          note,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || "下单失败");
        return;
      }
      router.push(`/orders/${data.order.id}`);
    } catch {
      setMessage("下单失败");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fade-in space-y-10">
      <header>
        <p className="eyebrow">下单</p>
        <h1 className="mt-3 font-display text-4xl tracking-[0.06em]">确认下单</h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
          选择设计稿并确认数量即可下单。生产资源由系统自动匹配，无需手动选厂。
        </p>
      </header>

      {designs.length === 0 ? (
        <div className="surface rounded-2xl p-8 text-center">
          <p className="text-[var(--text-muted)]">还没有可下单的设计稿</p>
          <Link href="/customize" className="btn btn-primary mt-5">
            去模板定制
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="surface rounded-2xl p-5">
            <p className="mb-3 text-xs tracking-wider text-[var(--text-muted)]">
              选择设计稿
            </p>
            <div className="space-y-2">
              {designs.map((d) => {
                const a = assets.find((x) => x.id === d.assetId);
                const t = templates.find((x) => x.id === d.templateId);
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setDesignId(d.id)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl border p-3 text-left transition",
                      designId === d.id
                        ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                        : "border-[var(--line)]"
                    )}
                  >
                    <div className="relative h-12 w-12 overflow-hidden rounded-lg bg-black/40">
                      {a && (
                        <Image
                          src={a.url}
                          alt=""
                          fill
                          unoptimized
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div>
                      <p className="text-sm">{d.name}</p>
                      <p className="text-xs text-[var(--text-muted)]">
                        {t?.name}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="surface h-fit rounded-2xl p-6">
            <p className="text-xs tracking-wider text-[var(--text-muted)]">
              订单确认
            </p>
            <h2 className="mt-2 font-display text-2xl">摘要</h2>

            <div className="mt-5 space-y-3 text-sm">
              <Row label="设计" value={design?.name || "—"} />
              <Row label="模板" value={template?.name || "—"} />
              <Row label="生产匹配" value="系统自动分配" />
              <Row
                label="参考交期"
                value={
                  template?.category === "card" ? "5-7 天" : "3-5 天"
                }
              />
            </div>

            {asset && (
              <div className="relative mt-5 aspect-square max-w-[180px] overflow-hidden rounded-xl border border-[var(--line)]">
                <Image
                  src={asset.url}
                  alt=""
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            )}

            <label className="mt-5 block">
              <span className="mb-2 block text-xs tracking-wider text-[var(--text-muted)]">
                数量（起订 {DEFAULT_QTY}，按 {QTY_STEP} 递增）
              </span>
              <input
                className="field"
                type="number"
                min={DEFAULT_QTY}
                step={QTY_STEP}
                value={quantity}
                onChange={(e) => setQuantity(snapQty(Number(e.target.value)))}
                onBlur={(e) => setQuantity(snapQty(Number(e.target.value)))}
              />
            </label>

            <label className="mt-4 block">
              <span className="mb-2 block text-xs tracking-wider text-[var(--text-muted)]">
                备注（可选）
              </span>
              <textarea
                className="field min-h-20 resize-y"
                placeholder="材质、覆膜、刀模等要求"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </label>

            <p className="mt-4 text-xs text-[var(--text-muted)]">
              Demo 模式：确认即生成订单，无需支付。
            </p>

            <button
              type="button"
              disabled={loading || !designId}
              onClick={placeOrder}
              className="btn btn-primary mt-5 w-full"
            >
              {loading ? "提交中…" : "确认下单"}
            </button>
            {message && (
              <p className="mt-3 text-sm text-[var(--danger)]">{message}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-2">
      <span className="text-[var(--text-muted)]">{label}</span>
      <span className="text-right">{value}</span>
    </div>
  );
}
