"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { templates } from "@/lib/seed";
import type { Asset, Design, Order } from "@/lib/types";
import { cn, nextStatus, statusFlow, statusLabel } from "@/lib/utils";

export default function OrderDetailPage() {
  const params = useParams();
  const id = String(params.id || "");
  const [order, setOrder] = useState<Order | null>(null);
  const [design, setDesign] = useState<Design | null>(null);
  const [asset, setAsset] = useState<Asset | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function load() {
    const res = await fetch("/api/store");
    const data = await res.json();
    const found = (data.orders as Order[]).find((o) => o.id === id) || null;
    setOrder(found);
    if (found) {
      const d =
        (data.designs as Design[]).find((x) => x.id === found.designId) ||
        null;
      setDesign(d);
      const a =
        (data.assets as Asset[]).find((x) => x.id === d?.assetId) || null;
      setAsset(a);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function advance() {
    setLoading(true);
    setMessage("");
    try {
      const res = await fetch("/api/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, action: "advance" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || "操作失败");
        return;
      }
      setOrder(data.order);
    } finally {
      setLoading(false);
    }
  }

  async function submitReview() {
    setLoading(true);
    setMessage("");
    try {
      const res = await fetch("/api/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id,
          action: "review",
          rating,
          comment,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || "评价失败");
        return;
      }
      setOrder(data.order);
      setMessage("评价已提交");
    } finally {
      setLoading(false);
    }
  }

  if (!order) {
    return (
      <div className="fade-in py-20 text-center">
        <p className="text-[var(--text-muted)]">订单不存在或加载中…</p>
        <Link href="/orders" className="btn btn-ghost mt-5">
          返回列表
        </Link>
      </div>
    );
  }

  const template = templates.find((t) => t.id === design?.templateId);
  const canAdvance = Boolean(nextStatus(order.status));
  const canReview =
    order.status === "delivered" || order.status === "reviewed";
  const leadDays = template?.category === "card" ? "5-7 天" : "3-5 天";

  return (
    <div className="fade-in space-y-8">
      <header>
        <Link
          href="/orders"
          className="text-xs tracking-wider text-[var(--text-muted)] hover:text-[var(--accent)]"
        >
          ← 我的订单
        </Link>
        <h1 className="mt-3 font-display text-4xl tracking-wide">{order.id}</h1>
        <p className="mt-2 text-sm text-[var(--text-muted)]">{design?.name}</p>
      </header>

      <section className="surface rounded-2xl p-6">
        <p className="mb-5 text-xs tracking-wider text-[var(--text-muted)]">
          生产进度（Demo 可手动推进）
        </p>
        <div className="flex flex-wrap gap-2">
          {statusFlow.map((s, i) => {
            const currentIdx = statusFlow.indexOf(order.status);
            const active = i <= currentIdx;
            return (
              <div key={s} className="flex items-center gap-2">
                <span
                  className={cn(
                    "rounded-full px-3 py-1 text-xs",
                    active
                      ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                      : "border border-[var(--line)] text-[var(--text-muted)]"
                  )}
                >
                  {statusLabel[s]}
                </span>
                {i < statusFlow.length - 1 && (
                  <span className="text-[var(--text-muted)]">→</span>
                )}
              </div>
            );
          })}
        </div>

        {canAdvance && (
          <button
            type="button"
            disabled={loading}
            onClick={advance}
            className="btn btn-primary mt-6"
          >
            推进到「{statusLabel[nextStatus(order.status)!]}」
          </button>
        )}
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="surface rounded-2xl p-6 space-y-3 text-sm">
          <h2 className="font-display text-xl">订单信息</h2>
          <Row label="生产匹配" value="系统已自动分配" />
          <Row label="模板" value={template?.name || "—"} />
          <Row label="数量" value={`${order.quantity} 件`} />
          <Row label="交期参考" value={leadDays} />
          <Row label="备注" value={order.note || "无"} />
          <Row
            label="下单时间"
            value={new Date(order.createdAt).toLocaleString("zh-CN")}
          />
        </div>

        <div className="surface rounded-2xl p-6">
          <h2 className="font-display text-xl">设计预览</h2>
          {asset ? (
            <div className="relative mt-4 aspect-square max-w-xs overflow-hidden rounded-xl border border-[var(--line)]">
              <Image
                src={asset.url}
                alt=""
                fill
                unoptimized
                className="object-cover"
              />
            </div>
          ) : (
            <p className="mt-4 text-sm text-[var(--text-muted)]">无预览</p>
          )}
        </div>
      </div>

      {canReview && (
        <section className="surface rounded-2xl p-6">
          <h2 className="font-display text-xl">评价</h2>
          {order.review ? (
            <div className="mt-4 text-sm">
              <p className="text-[var(--accent)]">
                {"★".repeat(order.review.rating)}
                {"☆".repeat(5 - order.review.rating)}
              </p>
              <p className="mt-2 text-[var(--text-muted)]">
                {order.review.comment || "（无文字评价）"}
              </p>
            </div>
          ) : (
            <div className="mt-4 space-y-4 max-w-md">
              <label className="block">
                <span className="mb-2 block text-xs text-[var(--text-muted)]">
                  评分
                </span>
                <select
                  className="field"
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                >
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {n} 星
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-xs text-[var(--text-muted)]">
                  评价内容
                </span>
                <textarea
                  className="field min-h-24"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="印刷品质、交期、沟通体验…"
                />
              </label>
              <button
                type="button"
                disabled={loading}
                onClick={submitReview}
                className="btn btn-primary"
              >
                提交评价
              </button>
            </div>
          )}
        </section>
      )}

      {message && <p className="text-sm text-[var(--text-muted)]">{message}</p>}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-[var(--line)] pb-2">
      <span className="text-[var(--text-muted)]">{label}</span>
      <span className="text-right">{value}</span>
    </div>
  );
}
