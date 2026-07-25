import { NextResponse } from "next/server";
import { addOrder, readStore, updateOrder } from "@/lib/store";
import { matchManufacturer, DEFAULT_MIN_ORDER } from "@/lib/match";
import type { OrderStatus } from "@/lib/types";
import { nextStatus } from "@/lib/utils";

export async function GET() {
  const store = await readStore();
  return NextResponse.json({ orders: store.orders });
}

export async function POST(req: Request) {
  const body = await req.json();
  const { designId, quantity, note } = body as {
    designId?: string;
    quantity?: number;
    note?: string;
  };

  if (!designId) {
    return NextResponse.json({ error: "请选择设计稿" }, { status: 400 });
  }

  const store = await readStore();
  const design = store.designs.find((d) => d.id === designId);
  if (!design) {
    return NextResponse.json({ error: "设计稿不存在" }, { status: 404 });
  }

  const mfr = matchManufacturer(design);
  const qty = Math.max(
    mfr.minOrder || DEFAULT_MIN_ORDER,
    Number(quantity) || mfr.minOrder || DEFAULT_MIN_ORDER
  );

  const order = await addOrder({
    designId,
    manufacturerId: mfr.id,
    quantity: qty,
    note: note || "",
  });

  return NextResponse.json({ order });
}

export async function PATCH(req: Request) {
  const body = await req.json();
  const { id, action, rating, comment } = body as {
    id?: string;
    action?: "advance" | "review";
    rating?: number;
    comment?: string;
  };

  if (!id) {
    return NextResponse.json({ error: "缺少订单 ID" }, { status: 400 });
  }

  const store = await readStore();
  const order = store.orders.find((o) => o.id === id);
  if (!order) {
    return NextResponse.json({ error: "订单不存在" }, { status: 404 });
  }

  if (action === "advance") {
    const next = nextStatus(order.status);
    if (!next) {
      return NextResponse.json(
        { error: "当前状态无法推进" },
        { status: 400 }
      );
    }
    const updated = await updateOrder(id, { status: next as OrderStatus });
    return NextResponse.json({ order: updated });
  }

  if (action === "review") {
    if (order.status !== "delivered" && order.status !== "reviewed") {
      return NextResponse.json(
        { error: "交付后才可评价" },
        { status: 400 }
      );
    }
    const updated = await updateOrder(id, {
      status: "reviewed",
      review: {
        rating: Math.min(5, Math.max(1, Number(rating) || 5)),
        comment: comment || "",
        createdAt: new Date().toISOString(),
      },
    });
    return NextResponse.json({ order: updated });
  }

  return NextResponse.json({ error: "未知操作" }, { status: 400 });
}
