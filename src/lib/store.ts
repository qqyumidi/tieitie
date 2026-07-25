import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import type { Asset, Design, Order, StoreData } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "store.json");
const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

const emptyStore = (): StoreData => ({
  assets: [],
  designs: [],
  orders: [],
});

async function ensureDirs() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
}

export async function readStore(): Promise<StoreData> {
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

export { UPLOAD_DIR };
