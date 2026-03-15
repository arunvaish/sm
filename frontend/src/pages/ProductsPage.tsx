import { useEffect, useState } from "react";
import client from "../api/client";

export default function ProductsPage() {
  const [items, setItems] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [suppliers, setSuppliers] = useState<any[]>([]);
  const [form, setForm] = useState<any>({ sku: "", name: "", description: "", categoryId: "", supplierId: "", purchasePrice: 0, sellingPrice: 0, reorderLevel: 0, minStock: 0, maxStock: 0 });
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const load = () => {
    client.get("/products").then((res) => setItems(res.data.data));
    client.get("/categories").then((res) => setCategories(res.data.data));
    client.get("/suppliers").then((res) => setSuppliers(res.data.data));
  };
  useEffect(() => { load(); }, []);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await client.post("/products", { ...form, categoryId: Number(form.categoryId), supplierId: form.supplierId ? Number(form.supplierId) : null, purchasePrice: Number(form.purchasePrice), sellingPrice: Number(form.sellingPrice), reorderLevel: Number(form.reorderLevel), minStock: Number(form.minStock), maxStock: Number(form.maxStock) });
      setMessage({ type: "success", text: "Product saved successfully." });
      setForm({ sku: "", name: "", description: "", categoryId: "", supplierId: "", purchasePrice: 0, sellingPrice: 0, reorderLevel: 0, minStock: 0, maxStock: 0 });
      load();
    } catch (err: any) {
      setMessage({ type: "error", text: err?.response?.data?.message || "Unable to save product." });
    }
  };
  return (
    <div className="page-grid">
      <section className="store-content">
        <div className="content-header"><h2>Product Master</h2><div className="header-actions"><button className="btn-primary" type="submit" form="product-form">Save Product</button></div></div>
        <div className="page-body">
          {message && <div className={message.type === "success" ? "message-success" : "message-error"}>{message.text}</div>}
          <form id="product-form" className="form-grid" onSubmit={submit}>
            <div className="field-row"><label>SKU</label><input className="form-input" value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} /></div>
            <div className="field-row"><label>Product Name</label><input className="form-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div className="field-row"><label>Description</label><textarea className="form-textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
            <div className="field-row"><label>Category</label><select className="form-select" value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}><option value="">Select category</option>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
            <div className="field-row"><label>Supplier</label><select className="form-select" value={form.supplierId} onChange={(e) => setForm({ ...form, supplierId: e.target.value })}><option value="">Optional supplier</option>{suppliers.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
            <div className="field-row"><label>Purchase Price</label><input className="form-input" type="number" value={form.purchasePrice} onChange={(e) => setForm({ ...form, purchasePrice: e.target.value })} /></div>
            <div className="field-row"><label>Selling Price</label><input className="form-input" type="number" value={form.sellingPrice} onChange={(e) => setForm({ ...form, sellingPrice: e.target.value })} /></div>
            <div className="field-row"><label>Reorder Level</label><input className="form-input" type="number" value={form.reorderLevel} onChange={(e) => setForm({ ...form, reorderLevel: e.target.value })} /></div>
            <div className="field-row"><label>Min Stock</label><input className="form-input" type="number" value={form.minStock} onChange={(e) => setForm({ ...form, minStock: e.target.value })} /></div>
            <div className="field-row"><label>Max Stock</label><input className="form-input" type="number" value={form.maxStock} onChange={(e) => setForm({ ...form, maxStock: e.target.value })} /></div>
          </form>
        </div>
      </section>
      <section className="store-content">
        <div className="content-header"><h2>Product List</h2></div>
        <div className="table-container"><table className="data-table"><thead><tr><th>SKU</th><th>Name</th><th>Category</th><th>Selling Price</th><th>Status</th></tr></thead><tbody>{items.map((item) => <tr key={item.id}><td>{item.sku}</td><td>{item.name}</td><td>{item.category?.name || "-"}</td><td>{item.sellingPrice}</td><td><span className={item.status === "ACTIVE" ? "badge badge-active" : "badge badge-inactive"}>{item.status}</span></td></tr>)}</tbody></table></div>
      </section>
    </div>
  );
}
