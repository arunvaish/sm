import { useEffect, useState } from "react";
import client from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function DashboardPage() {
  const [summary, setSummary] = useState<any>(null);
  const { user } = useAuth();

  useEffect(() => {
    client.get("/dashboard/summary").then((res) => setSummary(res.data.data));
  }, []);

  const cards = [
    ["Total Users", summary?.totalUsers ?? 0, "Active platform users"],
    ["Total Products", summary?.totalProducts ?? 0, "Items maintained in master"],
    ["Categories", summary?.totalCategories ?? 0, "Product categorization"],
    ["Suppliers", summary?.totalSuppliers ?? 0, "Approved vendor records"],
    ["Warehouses", summary?.totalWarehouses ?? 0, "Storage locations"],
    ["Low Stock", summary?.lowStockProducts ?? 0, "Items below reorder level"],
    ["Transactions", summary?.totalTransactions ?? 0, "Captured stock movement rows"],
  ];

  return (
    <div className="dashboard-content">
      <section className="dashboard-header">
        <h2>Welcome back, {user?.fullName || user?.username}</h2>
        <p>Here is the operational summary of your stock management system.</p>
      </section>

      <section className="stats-grid">
        {cards.map(([label, value, note]) => (
          <div key={String(label)} className="stat-card">
            <h3>{label}</h3>
            <div className="stat">{value}</div>
            <div className="stat-subtext">{note}</div>
          </div>
        ))}
      </section>

      <section className="store-content">
        <div className="content-header">
          <h2>Operational Snapshot</h2>
        </div>
        <div className="page-body">
          <div className="summary-grid">
            <div className="summary-item"><strong>System Status</strong>Healthy and ready for operations</div>
            <div className="summary-item"><strong>Logged in Role</strong>{user?.role}</div>
            <div className="summary-item"><strong>Priority Focus</strong>Complete product master and inventory transactions</div>
            <div className="summary-item"><strong>Next Step</strong>Use the left menu to open the required module</div>
          </div>
        </div>
      </section>
    </div>
  );
}
