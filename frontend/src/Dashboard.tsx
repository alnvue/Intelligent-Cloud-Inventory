import { useState } from "react";
import {
  Area, AreaChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { ArrowLeftRight, PackagePlus, TriangleAlert, X } from "lucide-react";
import type { Page } from "./App";
import {
  channelColors, channels, initialOrders, sales, schedule, stockHealth, topProducts, warehouses,
  type Alert, type Order, type Range,
} from "./data";
import Hero from "./Hero";
import { CountUp } from "./fx";

const money = (v: number) => v.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const tooltipStyle = { background: "#12101f", border: "1px solid #2a2547", borderRadius: 10, color: "#f1eefe" };

type Props = { alerts: Alert[]; onDismiss: (id: number) => void; onNavigate: (page: Page) => void };

export default function Dashboard({ alerts, onDismiss, onNavigate }: Props) {
  const [range, setRange] = useState<Range>("Month");
  const [orders, setOrders] = useState<Order[]>(initialOrders);

  const totalStock = stockHealth.reduce((sum, s) => sum + s.value, 0);
  const healthyPct = Math.round((stockHealth[0].value / totalStock) * 100);
  const totalUnits = warehouses.reduce((sum, w) => sum + w.units, 0);
  const soldThisMonth = sales.Month.reduce((sum, s) => sum + s.sold, 0);
  const setStatus = (id: string, status: Order["status"]) =>
    setOrders((list) => list.map((o) => (o.id === id ? { ...o, status } : o)));

  return (
    <div className="grid">
        <Hero healthyPct={healthyPct} units={totalUnits} sold={soldThisMonth} />
      {/* Row 1: warehouse cards + stock health donut */}
      {warehouses.map((w) => {
        const used = Math.round((w.units / w.capacity) * 100);
        return (
          <div key={w.code} className="panel">
            <div className="panel-head">
              <div><h3>{w.name}</h3><p className="muted">{w.code}</p></div>
              <span className="pill">{w.skus} SKUs</span>
            </div>
            <div className="progress-label"><span>Capacity used</span><b>{used}%</b></div>
            <div className="progress"><div style={{ width: `${used}%` }} /></div>
            <div className="panel-foot">
              <span className="chip"><CountUp value={w.units} /> units</span>
              <span className="chip warn"><TriangleAlert size={12} /> {w.lowStock} low</span>
            </div>
          </div>
        );
      })}

      <div className="panel">
        <div className="panel-head">
          <h3>Stock Health</h3>
          <button className="link" onClick={() => onNavigate("products")}>See all</button>
        </div>
        <div className="donut">
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={stockHealth} dataKey="value" nameKey="name" innerRadius={50} outerRadius={72} paddingAngle={3} stroke="none" animationDuration={1500}>
                {stockHealth.map((s) => <Cell key={s.name} fill={s.color} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
          <div className="donut-center"><b><CountUp value={healthyPct} />%</b><span>healthy</span></div>
        </div>
        <ul className="legend-list">
          {stockHealth.map((s) => (
            <li key={s.name}><i style={{ background: s.color }} />{s.name}<b>{s.value.toLocaleString()}</b></li>
          ))}
        </ul>
      </div>

      {/* Row 2: sales chart, incoming schedule, alerts */}
      <div className="panel span-2">
        <div className="panel-head">
          <h3>Sales vs Prediction</h3>
          <select value={range} onChange={(e) => setRange(e.target.value as Range)}>
            <option>Week</option>
            <option>Month</option>
            <option>Year</option>
          </select>
        </div>
        <ResponsiveContainer width="100%" height={230}>
          <AreaChart data={sales[range]} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#231f3a" vertical={false} />
            <XAxis dataKey="label" stroke="#6b6688" tickLine={false} axisLine={false} />
            <YAxis stroke="#6b6688" tickLine={false} axisLine={false} />
            <Tooltip contentStyle={tooltipStyle} />
            <Area type="monotone" dataKey="sold" name="Units sold" stroke="#a78bfa" strokeWidth={2} fill="url(#salesFill)" />
            <Area type="monotone" dataKey="predicted" name="Predicted" stroke="#f0abfc" strokeDasharray="5 5" fill="none" animationDuration={1500}/>
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="panel">
        <div className="panel-head"><h3>Incoming</h3></div>
        {schedule.map((s) => (
          <div key={s.title} className="event">
            <span className="event-icon">{s.kind === "Transfer" ? <ArrowLeftRight size={16} /> : <PackagePlus size={16} />}</span>
            <div><b>{s.title}</b><p className="muted">{s.detail}</p><p className="muted">{s.date}</p></div>
            <span className="time">{s.time}</span>
          </div>
        ))}
      </div>

      <div className="panel">
        <div className="panel-head"><h3>Alerts</h3><span className="pill">{alerts.length}</span></div>
        {alerts.length === 0 && <p className="muted">No alerts. Nice.</p>}
        {alerts.map((a) => (
          <div key={a.id} className={`alert ${a.level}`}>
            <div><b>{a.title}</b><p className="muted">{a.detail}</p></div>
            <button className="icon-btn small" onClick={() => onDismiss(a.id)} aria-label="Dismiss"><X size={14} /></button>
          </div>
        ))}
      </div>

      {/* Row 3: top sellers, recent orders, listings by channel */}
      <div className="panel">
        <div className="panel-head">
          <h3>Top Sellers</h3>
          <button className="link" onClick={() => onNavigate("products")}>See all</button>
        </div>
        {topProducts.map((p) => {
          const rising = p.trend[p.trend.length - 1] >= p.trend[0];
          return (
            <div key={p.sku} className="row">
              <div><b>{p.name}</b><p className="muted">{p.sku} · {p.sold} sold</p></div>
              <div className="spark">
                <ResponsiveContainer width="100%" height={32}>
                  <LineChart data={p.trend.map((v, i) => ({ i, v }))}>
                    <Line type="monotone" dataKey="v" stroke={rising ? "#34d399" : "#f87171"} strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          );
        })}
      </div>

      <div className="panel span-2">
        <div className="panel-head">
          <h3>Recent Orders</h3>
          <button className="link" onClick={() => onNavigate("orders")}>See all</button>
        </div>
        {orders.map((o) => (
          <div key={o.id} className="order">
            <span className="channel" style={{ background: channelColors[o.channel] }}>{o.channel.slice(0, 2)}</span>
            <div className="grow"><b>{o.id} · {o.customer}</b><p className="muted">{o.items}</p></div>
            <b>{money(o.total)}</b>
            <span className={`status ${o.status.toLowerCase()}`}>{o.status}</span>
            {o.status === "Reserved" && (
              <>
                <button className="btn-small" onClick={() => setStatus(o.id, "Fulfilled")}>Fulfil</button>
                <button className="btn-small ghost" onClick={() => setStatus(o.id, "Cancelled")}>Cancel</button>
              </>
            )}
          </div>
        ))}
      </div>

      <div className="panel">
        <div className="panel-head"><h3>Listings by Channel</h3></div>
        {channels.map((c) => (
          <div key={c.name} className="asset">
            <span><i style={{ background: channelColors[c.name] }} />{c.name}</span>
            <span className="count" style={{ background: channelColors[c.name] }}>{c.listings}</span>
          </div>
        ))}
      </div>
    </div>
  );
}