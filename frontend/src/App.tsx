import { useState, type ReactNode, type MouseEvent as ReactMouseEvent } from "react";
import {
  Bell, Camera, LayoutDashboard, Package, Search,
  ShoppingCart, TrendingUp, Warehouse as WarehouseIcon, X,
} from "lucide-react";
import Dashboard from "./Dashboard";
import Products from "./Products";
import { initialAlerts, type Alert } from "./data";

export type Page = "dashboard" | "products" | "warehouses" | "orders" | "forecasts" | "scanner";

const nav: { page: Page; label: string; icon: ReactNode }[] = [
  { page: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
  { page: "products", label: "Products", icon: <Package size={18} /> },
  { page: "warehouses", label: "Warehouses", icon: <WarehouseIcon size={18} /> },
  { page: "orders", label: "Orders", icon: <ShoppingCart size={18} /> },
  { page: "forecasts", label: "Forecasts", icon: <TrendingUp size={18} /> },
  { page: "scanner", label: "Price Scanner", icon: <Camera size={18} /> },
];

const titles: Record<Page, string> = {
  dashboard: "Dashboard", products: "Products", warehouses: "Warehouses",
  orders: "Orders", forecasts: "Forecasts", scanner: "Price Scanner",
};

// Tells the card under the cursor where the mouse is, so CSS can tilt it and move the light
function hudMove(e: ReactMouseEvent<HTMLElement>) {
  const panel = (e.target as HTMLElement).closest<HTMLElement>(".panel");
  if (!panel) return;
  const r = panel.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  panel.style.setProperty("--x", `${x * 100}%`);
  panel.style.setProperty("--y", `${y * 100}%`);
  panel.style.setProperty("--rx", `${(0.5 - y) * 6}deg`);
  panel.style.setProperty("--ry", `${(x - 0.5) * 6}deg`);
}

export default function App() {
  const [page, setPage] = useState<Page>("dashboard");
  const [search, setSearch] = useState("");
  const [alerts, setAlerts] = useState<Alert[]>(initialAlerts);
  const [bellOpen, setBellOpen] = useState(false);

  const dismiss = (id: number) => setAlerts((list) => list.filter((a) => a.id !== id));

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand"><img src="/logo.png" alt="ANV logo" className="logo-img" />ANV<span className="dot">.</span></div>
        <nav>
          {nav.map((n) => (
            <button key={n.page} className={page === n.page ? "nav-item active" : "nav-item"} onClick={() => setPage(n.page)}>
              {n.icon}{n.label}
            </button>
          ))}
        </nav>
        <div className="promo">
          <Camera size={28} />
          <b>Price Scanner</b>
          <p>Snap a photo and see what it resells for.</p>
          <button className="btn-primary" onClick={() => setPage("scanner")}>Scan an item</button>
        </div>
      </aside>

      <div className="content">
        <header className="topbar">
          <h1>{titles[page]}</h1>
          <label className="search">
            <Search size={16} />
            <input
              placeholder="Search products, SKUs…"
              value={search}
              onChange={(e) => { setSearch(e.target.value); if (e.target.value) setPage("products"); }}
            />
          </label>
          <div className="bell-wrap">
            <button className="icon-btn" onClick={() => setBellOpen(!bellOpen)} aria-label="Alerts">
              <Bell size={18} />
              {alerts.length > 0 && <span className="badge">{alerts.length}</span>}
            </button>
            {bellOpen && (
              <div className="dropdown">
                {alerts.length === 0 && <p className="muted">All caught up.</p>}
                {alerts.map((a) => (
                  <div key={a.id} className="dropdown-row">
                    <div><b>{a.title}</b><p className="muted">{a.detail}</p></div>
                    <button className="icon-btn small" onClick={() => dismiss(a.id)} aria-label="Dismiss"><X size={14} /></button>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="user">
            <span className="avatar">SA</span>
            <div><b>Store Admin</b><p className="muted">Admin</p></div>
          </div>
        </header>

        <main className="main" onMouseMove={hudMove}>
          {page === "dashboard" && <Dashboard alerts={alerts} onDismiss={dismiss} onNavigate={setPage} />}
          {page === "products" && <Products search={search} onSearch={setSearch} />}
          {page !== "dashboard" && page !== "products" && <ComingSoon page={page} />}
        </main>
      </div>
    </div>
  );
}

function ComingSoon({ page }: { page: Page }) {
  const phase: Record<Page, string> = {
    dashboard: "", products: "", warehouses: "Phase 5", orders: "Phase 5", forecasts: "Phase 9", scanner: "Phase 10",
  };
  return (
    <div className="panel coming">
      <h2>{titles[page]}</h2>
      <p className="muted">This screen gets built in {phase[page]} of the guide, once the API behind it exists.</p>
    </div>
  );
}