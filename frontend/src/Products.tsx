import { useState, type FormEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import { initialProducts, type Product } from "./data";

const emptyForm = { sku: "", name: "", category: "Apparel", price: "", onHand: "", reorderPoint: "5" };

type Props = { search: string; onSearch: (value: string) => void };

export default function Products({ search, onSearch }: Props) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const q = search.trim().toLowerCase();
  const visible = products.filter((p) => !q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q));

  function addProduct(e: FormEvent) {
    e.preventDefault();
    if (!form.sku || !form.name) return setError("SKU and name are required.");
    if (products.some((p) => p.sku.toLowerCase() === form.sku.toLowerCase())) return setError("That SKU already exists.");
    const product: Product = {
      id: Date.now(), sku: form.sku, name: form.name, category: form.category,
      price: Number(form.price) || 0, onHand: Number(form.onHand) || 0, reorderPoint: Number(form.reorderPoint) || 0,
    };
    setProducts([product, ...products]);
    setForm(emptyForm);
    setError("");
    setShowForm(false);
  }

  return (
    <div className="panel">
      <div className="panel-head">
        <input className="input" placeholder="Search by name or SKU" value={search} onChange={(e) => onSearch(e.target.value)} />
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}><Plus size={16} /> Add product</button>
      </div>

      {showForm && (
        <form className="form" onSubmit={addProduct}>
          <input className="input" placeholder="SKU" value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} />
          <input className="input" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            <option>Apparel</option><option>Shoes</option><option>Electronics</option><option>Accessories</option>
          </select>
          <input className="input" placeholder="Price" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          <input className="input" placeholder="On hand" type="number" value={form.onHand} onChange={(e) => setForm({ ...form, onHand: e.target.value })} />
          <input className="input" placeholder="Reorder at" type="number" value={form.reorderPoint} onChange={(e) => setForm({ ...form, reorderPoint: e.target.value })} />
          <button className="btn-primary" type="submit">Save</button>
          {error && <p className="error">{error}</p>}
        </form>
      )}

      <table className="table">
        <thead>
          <tr><th>SKU</th><th>Name</th><th>Category</th><th>Price</th><th>On hand</th><th>Status</th><th></th></tr>
        </thead>
        <tbody>
          {visible.map((p) => {
            const status = p.onHand === 0 ? "out" : p.onHand <= p.reorderPoint ? "low" : "ok";
            return (
              <tr key={p.id}>
                <td>{p.sku}</td>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>${p.price.toFixed(2)}</td>
                <td>{p.onHand}</td>
                <td><span className={`status ${status}`}>{status === "ok" ? "In stock" : status === "low" ? "Low" : "Out"}</span></td>
                <td>
                  <button className="icon-btn small" aria-label="Delete"
                    onClick={() => setProducts(products.filter((x) => x.id !== p.id))}>
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            );
          })}
          {visible.length === 0 && (
            <tr><td colSpan={7} className="muted">No products match "{search}".</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}