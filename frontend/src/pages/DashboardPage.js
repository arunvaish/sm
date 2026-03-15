import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import client from "../api/client";
import { useAuth } from "../context/AuthContext";
export default function DashboardPage() {
    const [summary, setSummary] = useState(null);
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
    return (_jsxs("div", { className: "dashboard-content", children: [_jsxs("section", { className: "dashboard-header", children: [_jsxs("h2", { children: ["Welcome back, ", user?.fullName || user?.username] }), _jsx("p", { children: "Here is the operational summary of your stock management system." })] }), _jsx("section", { className: "stats-grid", children: cards.map(([label, value, note]) => (_jsxs("div", { className: "stat-card", children: [_jsx("h3", { children: label }), _jsx("div", { className: "stat", children: value }), _jsx("div", { className: "stat-subtext", children: note })] }, String(label)))) }), _jsxs("section", { className: "store-content", children: [_jsx("div", { className: "content-header", children: _jsx("h2", { children: "Operational Snapshot" }) }), _jsx("div", { className: "page-body", children: _jsxs("div", { className: "summary-grid", children: [_jsxs("div", { className: "summary-item", children: [_jsx("strong", { children: "System Status" }), "Healthy and ready for operations"] }), _jsxs("div", { className: "summary-item", children: [_jsx("strong", { children: "Logged in Role" }), user?.role] }), _jsxs("div", { className: "summary-item", children: [_jsx("strong", { children: "Priority Focus" }), "Complete product master and inventory transactions"] }), _jsxs("div", { className: "summary-item", children: [_jsx("strong", { children: "Next Step" }), "Use the left menu to open the required module"] })] }) })] })] }));
}
