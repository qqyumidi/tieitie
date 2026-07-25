import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import type { Asset, Design, Order, OrderStatus, StoreData } from "./types";
import { nextStatus } from "./utils";

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "store.json");
const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

/** Demo: auto-advance every N ms after createdAt */
const PROGRESS_STEPS: Array<{ afterMs: number; status: OrderStatus }> = [
  { afterMs: 12_000, status: "producing" },
  { afterMs: 28_000, status: "shipping" },
  { afterMs: 48_000, status: "delivered" },
];

const emptyStore = (): StoreData => ({
  assets: [],
  designs: [],
  orders: [],
});

async function ensureDirs() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
}

async function loadStoreRaw(): Promise<StoreData> {
  await ensureDirs();
  try {
    const raw = await fs.readFile(STORE_PATH, "utf-8");
    return JSON.parse(raw) as StoreData;
  } catch {
    const store = emptyStore();
    await writeStore(store);
    return store;
  }
}

function desiredStatusByAge(order: Order, now: number): OrderStatus {
  if (order.status === "reviewed") return "reviewed";
  const age = now - new Date(order.createdAt).getTime();
  let desired: OrderStatus = "placed";
  for (const step of PROGRESS_STEPS) {
    if (age >= step.afterMs) desired = step.status;
  }
  return desired;
}

function statusRank(status: OrderStatus) {
  const order = ["placed", "producing", "shipping", "delivered", "reviewed"];
  return order.indexOf(status);
}

/** Silently advance demo orders based on elapsed time (never past delivered without review). */
function syncDemoProgress(store: StoreData): boolean {
  const now = Date.now();
  let changed = false;
  for (const order of store.orders) {
    if (order.status === "reviewed") continue;
    const desired = desiredStatusByAge(order, now);
    if (statusRank(desired) > statusRank(order.status)) {
      order.status = desired;
      order.updatedAt = new Date(now).toISOString();
      changed = true;
    }
  }
  return changed;
}

export async function readStore(): Promise<StoreData> {
  const store = await loadStoreRaw();
  if (syncDemoProgress(store)) {
    await writeStore(store);
  }
  return store;
}

export async function writeStore(store: StoreData) {
  await ensureDirs();
  await fs.writeFile(STORE_PATH, JSON.stringify(store, null, 2), "utf-8");
}

export async function saveUploadedFile(
  file: File,
  prefix = "upload"
): Promise<{ id: string; url: string; filename: string }> {
  await ensureDirs();
  const id = randomUUID();
  const ext = path.extname(file.name) || ".png";
  const filename = `${prefix}-${id}${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(UPLOAD_DIR, filename), buffer);
  return { id, url: `/uploads/${filename}`, filename };
}

export async function addAsset(
  partial: Omit<Asset, "id" | "createdAt"> & { id?: string }
): Promise<Asset> {
  const store = await readStore();
  const asset: Asset = {
    id: partial.id ?? randomUUID(),
    name: partial.name,
    url: partial.url,
    prompt: partial.prompt,
    source: partial.source,
    createdAt: new Date().toISOString(),
  };
  store.assets.unshift(asset);
  await writeStore(store);
  return asset;
}

export async function addDesign(
  partial: Omit<Design, "id" | "createdAt">
): Promise<Design> {
  const store = await readStore();
  const design: Design = {
    id: randomUUID(),
    ...partial,
    createdAt: new Date().toISOString(),
  };
  store.designs.unshift(design);
  await writeStore(store);
  return design;
}

function createOrderId() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 8; i++) {
    suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `TT${suffix}`;
}

export async function addOrder(
  partial: Omit<Order, "id" | "createdAt" | "updatedAt" | "status" | "review">
): Promise<Order> {
  const store = await readStore();
  const now = new Date().toISOString();
  const order: Order = {
    id: createOrderId(),
    ...partial,
    status: "placed",
    createdAt: now,
    updatedAt: now,
  };
  store.orders.unshift(order);
  await writeStore(store);
  return order;
}

export async function updateOrder(
  id: string,
  patch: Partial<Order>
): Promise<Order | null> {
  const store = await readStore();
  const idx = store.orders.findIndex((o) => o.id === id);
  if (idx < 0) return null;
  store.orders[idx] = {
    ...store.orders[idx],
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  await writeStore(store);
  return store.orders[idx];
}

export { UPLOAD_DIR, nextStatus };
