import { useEffect, useState } from "react";
import client from "../api/client";

export default function InventoryPage() {
  const [balances, setBalances] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [warehouses, setWarehouses] = useState<any[]>([]);
  const [form, setForm] = useState<any>({ productId: "", warehouseId: "", movementType: "OPENING", quantity: 1, remarks: "" });
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const load = () => {
    client.get("/inventory/balances").then((res) => setBalances(res.data.data));
    client.get("/inventory/transactions").then((res) => setTransactions(res.data.data));
    client.get("/products").then((res) => setProducts(res.data.data));
    client.get("/warehouses").then((res) => setWarehouses(res.data.data));
  };
  useEffect(() => { load(); }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await client.post("/inventory/transactions", { ...form, productId: Number(form.productId), warehouseId: Number(form.warehouseId), quantity: Number(form.quantity) });
      setMessage({ type: "success", text: "Inventory transaction saved successfully." });
      setForm({ productId: "", warehouseId: "", movementType: "OPENING", quantity: 1, remarks: "" });
      load();
    } catch (err: any) {
      setMessage({ type: "error", text: err?.response?.data?.message || "Unable to save transaction." });
    }
  };

  return (
    <div className="stack">
      <section className="store-content">
        <div className="content-header"><h2>Stock Transactions</h2><div className="header-actions"><button className="btn-primary" type="submit" form="inventory-form">Save Transaction</button></div></div>
        <div className="page-body">
          {message && <div className={message.type === "success" ? "message-success" : "message-error"}>{message.text}</div>}
          <form id="inventory-form" className="form-grid" onSubmit={submit}>
            <div className="field-row"><label>Product</label><select className="form-select" value={form.productId} onChange={(e) => setForm({ ...form, productId: e.target.value })}><option value="">Select product</option>{products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
            <div className="field-row"><label>Warehouse</label><select className="form-select" value={form.warehouseId} onChange={(e) => setForm({ ...form, warehouseId: e.target.value })}><option value="">Select warehouse</option>{warehouses.map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}</select></div>
            <div className="field-row"><label>Movement Type</label><select className="form-select" value={form.movementType} onChange={(e) => setForm({ ...form, movementType: e.target.value })}><option>OPENING</option><option>PURCHASE_IN</option><option>SALES_OUT</option><option>TRANSFER_IN</option><option>TRANSFER_OUT</option><option>ADJUSTMENT_IN</option><option>ADJUSTMENT_OUT</option></select></div>
            <div className="field-row"><label>Quantity</label><input className="form-input" type="number" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} /></div>
            <div className="field-row"><label>Remarks</label><textarea className="form-textarea" value={form.remarks} onChange={(e) => setForm({ ...form, remarks: e.target.value })} /></div>
          </form>
        </div>
      </section>
      <section className="store-content">
        <div className="content-header"><h2>Inventory Balance</h2></div>
        <div className="table-container"><table className="data-table"><thead><tr><th>Product</th><th>Warehouse</th><th>Quantity</th></tr></thead><tbody>{balances.map((b) => <tr key={b.id}><td>{b.product?.name}</td><td>{b.warehouse?.name}</td><td>{b.quantity}</td></tr>)}</tbody></table></div>
      </section>
      <section className="store-content">
        <div className="content-header"><h2>Recent Transactions</h2></div>
        <div className="table-container"><table className="data-table"><thead><tr><th>Product</th><th>Warehouse</th><th>Type</th><th>Qty</th><th>Balance After</th><th>Created By</th></tr></thead><tbody>{transactions.map((t) => <tr key={t.id}><td>{t.product?.name}</td><td>{t.warehouse?.name}</td><td><span className="badge badge-info">{t.movementType}</span></td><td>{t.quantity}</td><td>{t.balanceAfterTransaction}</td><td>{t.createdBy?.username || "-"}</td></tr>)}</tbody></table></div>
      </section>
    </div>
  );
}
