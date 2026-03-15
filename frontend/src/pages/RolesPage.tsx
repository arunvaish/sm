import { useEffect, useState } from "react";
import client from "../api/client";

export default function RolesPage() {
  const [roles, setRoles] = useState<any[]>([]);
  useEffect(() => { client.get("/roles").then((res) => setRoles(res.data.data)); }, []);
  return (
    <div className="stack">
      <section className="store-content">
        <div className="content-header"><h2>Role Management</h2></div>
        <div className="page-body">
          <div className="summary-grid">
            <div className="summary-item"><strong>Admin</strong>Full access to all modules and setup.</div>
            <div className="summary-item"><strong>Manager</strong>Can manage operations and monitor inventory.</div>
            <div className="summary-item"><strong>Staff</strong>Limited access for daily transactions and master data usage.</div>
          </div>
        </div>
      </section>
      <section className="store-content">
        <div className="content-header"><h2>Available Roles</h2></div>
        <div className="table-container"><table className="data-table"><thead><tr><th>Role</th><th>Description</th><th>Status</th></tr></thead><tbody>{roles.map((role) => <tr key={role.id}><td>{role.name}</td><td>{role.description}</td><td><span className={role.status === "ACTIVE" ? "badge badge-active" : "badge badge-inactive"}>{role.status}</span></td></tr>)}</tbody></table></div>
      </section>
    </div>
  );
}
