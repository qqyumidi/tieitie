import type { OrderStatus } from "./types";

export const statusLabel: Record<OrderStatus, string> = {
  placed: "已下单",
  producing: "生产中",
  shipping: "配送中",
  delivered: "已交付",
  reviewed: "已评价",
};

export const statusFlow: OrderStatus[] = [
  "placed",
  "producing",
  "shipping",
  "delivered",
  "reviewed",
];

export function nextStatus(current: OrderStatus): OrderStatus | null {
  const i = statusFlow.indexOf(current);
  if (i < 0 || i >= statusFlow.length - 1) return null;
  // reviewed is via review action
  if (statusFlow[i + 1] === "reviewed") return null;
  return statusFlow[i + 1];
}

export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}
