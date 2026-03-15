import { useEffect, useState } from "react";
import client from "../api/client";

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [form, setForm] = useState({ fullName: "", username: "", email: "", phone: "", password: "", role: "STAFF" });
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const load = () => client.get("/users").then((res) => setUsers(res.data.data));
  useEffect(() => { load(); }, []);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await client.post("/users", form);
      setMessage({ type: "success", text: "User created successfully." });
      setForm({ fullName: "", username: "", email: "", phone: "", password: "", role: "STAFF" });
      load();
    } catch (err: any) {
      setMessage({ type: "error", text: err?.response?.data?.message || "Unable to create user." });
    }
  };
  const badgeClass = (status: string) => status === "ACTIVE" ? "badge badge-active" : "badge badge-inactive";
  return (
    <div className="page-grid">
      <section className="store-content">
        <div className="content-header"><h2>User Management</h2><div className="header-actions"><button className="btn-primary" type="submit" form="user-form">Create User</button></div></div>
        <div className="page-body">
          {message && <div className={message.type === "success" ? "message-success" : "message-error"}>{message.text}</div>}
          <form id="user-form" className="form-grid" onSubmit={submit}>
            <div className="field-row"><label>Full Name</label><input className="form-input" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} /></div>
            <div className="field-row"><label>Username</label><input className="form-input" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} /></div>
            <div className="field-row"><label>Email</label><input className="form-input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            <div className="field-row"><label>Phone</label><input className="form-input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
            <div className="field-row"><label>Password</label><input className="form-input" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
            <div className="field-row"><label>Role</label><select className="form-select" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}><option value="ADMIN">ADMIN</option><option value="MANAGER">MANAGER</option><option value="STAFF">STAFF</option></select></div>
          </form>
        </div>
      </section>
      <section className="store-content">
        <div className="content-header"><h2>Existing Users</h2></div>
        <div className="table-container"><table className="data-table"><thead><tr><th>Full Name</th><th>Username</th><th>Email</th><th>Role</th><th>Status</th></tr></thead><tbody>{users.map((item) => <tr key={item.id}><td>{item.fullName}</td><td>{item.username}</td><td>{item.email}</td><td><span className="badge badge-info">{item.role}</span></td><td><span className={badgeClass(item.status)}>{item.status}</span></td></tr>)}</tbody></table></div>
      </section>
    </div>
  );
}
