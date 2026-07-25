export type ProductCategory = "sticker" | "card";

export type OrderStatus =
  | "placed"
  | "producing"
  | "shipping"
  | "delivered"
  | "reviewed";

export interface Manufacturer {
  id: string;
  name: string;
  tagline: string;
  specialty: string[];
  leadDays: string;
  rating: number;
  location: string;
  minOrder: number;
  description: string;
}

export interface Template {
  id: string;
  name: string;
  category: ProductCategory;
  shape: "circle" | "diecut" | "portrait" | "square";
  size: string;
  /** Primary dimension for scene scale labels */
  sizeMm: number;
  sizeIn: number;
  sizeHint: string;
  description: string;
  bg: string;
  accent: string;
}

export interface Asset {
  id: string;
  name: string;
  url: string;
  prompt?: string;
  source: "upload" | "ai";
  createdAt: string;
}

export interface Design {
  id: string;
  name: string;
  templateId: string;
  assetId: string;
  title?: string;
  createdAt: string;
}

export interface Order {
  id: string;
  designId: string;
  manufacturerId: string;
  quantity: number;
  note: string;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
  review?: {
    rating: number;
    comment: string;
    createdAt: string;
  };
}

export interface StoreData {
  assets: Asset[];
  designs: Design[];
  orders: Order[];
}
