import { useEffect, useState } from "react";
import client from "../api/client";

export default function SuppliersPage() {
  const [items, setItems] = useState<any[]>([]);
  const [form, setForm] = useState<any>({ code: "", name: "", contactPerson: "", email: "", phone: "", address: "", gstin: "" });
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const load = () => client.get("/suppliers").then((res) => setItems(res.data.data));
  useEffect(() => { load(); }, []);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await client.post("/suppliers", form);
      setMessage({ type: "success", text: "Supplier saved successfully." });
      setForm({ code: "", name: "", contactPerson: "", email: "", phone: "", address: "", gstin: "" });
      load();
    } catch (err: any) {
      setMessage({ type: "error", text: err?.response?.data?.message || "Unable to save supplier." });
    }
  };
  return (
    <div className="page-grid">
      <section className="store-content">
        <div className="content-header"><h2>Supplier Master</h2><div className="header-actions"><button className="btn-primary" type="submit" form="supplier-form">Save Supplier</button></div></div>
        <div className="page-body">
          {message && <div className={message.type === "success" ? "message-success" : "message-error"}>{message.text}</div>}
          <form id="supplier-form" className="form-grid" onSubmit={submit}>
            <div className="field-row"><label>Supplier Code</label><input className="form-input" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} /></div>
            <div className="field-row"><label>Supplier Name</label><input className="form-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div className="field-row"><label>Contact Person</label><input className="form-input" value={form.contactPerson} onChange={(e) => setForm({ ...form, contactPerson: e.target.value })} /></div>
            <div className="field-row"><label>Email</label><input className="form-input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            <div className="field-row"><label>Phone</label><input className="form-input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
            <div className="field-row"><label>GSTIN</label><input className="form-input" value={form.gstin} onChange={(e) => setForm({ ...form, gstin: e.target.value })} /></div>
            <div className="field-row"><label>Address</label><textarea className="form-textarea" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></div>
          </form>
        </div>
      </section>
      <section className="store-content">
        <div className="content-header"><h2>Supplier List</h2></div>
        <div className="table-container"><table className="data-table"><thead><tr><th>Code</th><th>Name</th><th>Contact Person</th><th>Phone</th><th>Email</th></tr></thead><tbody>{items.map((item) => <tr key={item.id}><td>{item.code}</td><td>{item.name}</td><td>{item.contactPerson || "-"}</td><td>{item.phone || "-"}</td><td>{item.email || "-"}</td></tr>)}</tbody></table></div>
      </section>
    </div>
  );
}
