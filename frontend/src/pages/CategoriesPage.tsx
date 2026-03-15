import { useEffect, useState } from "react";
import client from "../api/client";

export default function CategoriesPage() {
  const [items, setItems] = useState<any[]>([]);
  const [form, setForm] = useState({ code: "", name: "", description: "" });
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const load = () => client.get("/categories").then((res) => setItems(res.data.data));
  useEffect(() => { load(); }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await client.post("/categories", form);
      setMessage({ type: "success", text: "Category saved successfully." });
      setForm({ code: "", name: "", description: "" });
      load();
    } catch (err: any) {
      setMessage({ type: "error", text: err?.response?.data?.message || "Unable to save category." });
    }
  };

  return (
    <div className="page-grid">
      <section className="store-content">
        <div className="content-header"><h2>Category Master</h2><div className="header-actions"><button className="btn-primary" type="submit" form="category-form">Save Category</button></div></div>
        <div className="page-body">
          {message && <div className={message.type === "success" ? "message-success" : "message-error"}>{message.text}</div>}
          <form id="category-form" className="form-grid" onSubmit={submit}>
            <div className="field-row"><label>Category Code</label><input className="form-input" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} /></div>
            <div className="field-row"><label>Category Name</label><input className="form-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div className="field-row"><label>Description</label><textarea className="form-textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
          </form>
        </div>
      </section>
      <section className="store-content">
        <div className="content-header"><h2>Existing Categories</h2></div>
        <div className="table-container">
          <table className="data-table"><thead><tr><th>Code</th><th>Name</th><th>Description</th></tr></thead><tbody>
            {items.map((item) => <tr key={item.id}><td>{item.code}</td><td>{item.name}</td><td>{item.description || "-"}</td></tr>)}
          </tbody></table>
        </div>
      </section>
    </div>
  );
}
