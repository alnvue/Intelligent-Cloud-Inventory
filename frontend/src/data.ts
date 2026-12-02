export type Warehouse = { code: string; name: string; units: number; capacity: number; skus: number; lowStock: number };
export type Range = "Week" | "Month" | "Year";
export type Alert = { id: number; title: string; detail: string; level: "low" | "out" | "sync" };
export type Order = { id: string; channel: string; customer: string; items: string; total: number; status: "Reserved" | "Fulfilled" | "Cancelled" };
export type Product = { id: number; sku: string; name: string; category: string; price: number; onHand: number; reorderPoint: number };

export const warehouses: Warehouse[] = [
  { code: "DAL-01", name: "Dallas", units: 21480, capacity: 30000, skus: 640, lowStock: 88 },
  { code: "CHI-01", name: "Chicago", units: 17132, capacity: 20000, skus: 512, lowStock: 61 },
  { code: "ATL-01", name: "Atlanta", units: 6210, capacity: 15000, skus: 214, lowStock: 23 },
];

export const stockHealth = [
  { name: "In stock", value: 1010, color: "#8b5cf6" },
  { name: "Low stock", value: 172, color: "#fbbf24" },
  { name: "Out of stock", value: 58, color: "#f87171" },
];

export const sales: Record<Range, { label: string; sold: number; predicted: number }[]> = {
  Week: [
    { label: "Mon", sold: 42, predicted: 45 }, { label: "Tue", sold: 38, predicted: 40 },
    { label: "Wed", sold: 51, predicted: 48 }, { label: "Thu", sold: 47, predicted: 50 },
    { label: "Fri", sold: 63, predicted: 60 }, { label: "Sat", sold: 88, predicted: 82 },
    { label: "Sun", sold: 79, predicted: 84 },
  ],
  Month: [
    { label: "Wk 1", sold: 310, predicted: 300 }, { label: "Wk 2", sold: 342, predicted: 330 },
    { label: "Wk 3", sold: 298, predicted: 320 }, { label: "Wk 4", sold: 401, predicted: 390 },
  ],
  Year: [
    { label: "Jan", sold: 820, predicted: 800 }, { label: "Feb", sold: 760, predicted: 790 },
    { label: "Mar", sold: 910, predicted: 890 }, { label: "Apr", sold: 980, predicted: 1000 },
    { label: "May", sold: 1040, predicted: 1020 }, { label: "Jun", sold: 1120, predicted: 1100 },
    { label: "Jul", sold: 1080, predicted: 1110 }, { label: "Aug", sold: 1150, predicted: 1160 },
    { label: "Sep", sold: 1210, predicted: 1240 }, { label: "Oct", sold: 1300, predicted: 1320 },
    { label: "Nov", sold: 1480, predicted: 1450 }, { label: "Dec", sold: 1720, predicted: 1690 },
  ],
};

export const schedule = [
  { title: "Restock: Nike supplier", detail: "DAL-01 · 240 units", date: "Dec 3", time: "9:30 AM", kind: "Receipt" },
  { title: "Transfer CHI-01 → ATL-01", detail: "Electronics · 60 units", date: "Dec 4", time: "1:00 PM", kind: "Transfer" },
  { title: "Restock: thrift haul", detail: "CHI-01 · 85 units", date: "Dec 6", time: "11:00 AM", kind: "Receipt" },
];

export const initialAlerts: Alert[] = [
  { id: 1, title: "Low stock: Air Max 90", detail: "DAL-01 · 3 left (reorder at 10)", level: "low" },
  { id: 2, title: "Out of stock: Levi's 501", detail: "CHI-01 · 0 left", level: "out" },
  { id: 3, title: "Warehouses synced", detail: "Transfer TRF-8841 completed", level: "sync" },
];

export const topProducts = [
  { sku: "SKU-014", name: "Air Max 90", sold: 84, trend: [4, 6, 5, 8, 7, 9, 12] },
  { sku: "SKU-022", name: "Vintage Carhartt Jacket", sold: 61, trend: [9, 8, 7, 8, 6, 5, 4] },
  { sku: "SKU-031", name: "AirPods Pro 2", sold: 57, trend: [3, 5, 4, 6, 8, 7, 9] },
  { sku: "SKU-047", name: "Levi's 501", sold: 49, trend: [7, 6, 8, 5, 4, 3, 2] },
];

export const channelColors: Record<string, string> = {
  eBay: "#2563eb", Poshmark: "#be185d", Depop: "#dc2626", Facebook: "#4f46e5", Mercari: "#7c3aed",
};

export const initialOrders: Order[] = [
  { id: "SO-1042", channel: "eBay", customer: "J. Rivera", items: "Air Max 90 ×1", total: 129, status: "Reserved" },
  { id: "SO-1041", channel: "Poshmark", customer: "K. Lee", items: "Carhartt Jacket ×1", total: 95, status: "Reserved" },
  { id: "SO-1040", channel: "Depop", customer: "M. Chen", items: "Levi's 501 ×2", total: 88, status: "Fulfilled" },
  { id: "SO-1039", channel: "Facebook", customer: "A. Patel", items: "AirPods Pro 2 ×1", total: 160, status: "Fulfilled" },
];

export const channels = [
  { name: "eBay", listings: 125 }, { name: "Poshmark", listings: 82 },
  { name: "Depop", listings: 47 }, { name: "Facebook", listings: 31 },
];

export const initialProducts: Product[] = [
  { id: 1, sku: "SKU-014", name: "Air Max 90 (Size 10)", category: "Shoes", price: 129, onHand: 3, reorderPoint: 10 },
  { id: 2, sku: "SKU-022", name: "Vintage Carhartt Jacket", category: "Apparel", price: 95, onHand: 14, reorderPoint: 5 },
  { id: 3, sku: "SKU-031", name: "AirPods Pro 2", category: "Electronics", price: 160, onHand: 22, reorderPoint: 8 },
  { id: 4, sku: "SKU-047", name: "Levi's 501", category: "Apparel", price: 44, onHand: 0, reorderPoint: 6 },
  { id: 5, sku: "SKU-052", name: "Nintendo Switch OLED", category: "Electronics", price: 289, onHand: 7, reorderPoint: 4 },
  { id: 6, sku: "SKU-063", name: "Coach Tabby Bag", category: "Accessories", price: 210, onHand: 5, reorderPoint: 3 },
  { id: 7, sku: "SKU-071", name: "Jordan 4 Retro", category: "Shoes", price: 240, onHand: 2, reorderPoint: 4 },
  { id: 8, sku: "SKU-088", name: "Patagonia Fleece", category: "Apparel", price: 78, onHand: 18, reorderPoint: 6 },
];