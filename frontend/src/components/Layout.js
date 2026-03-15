import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
const menu = [
    { id: "dashboard", label: "Dashboard", icon: "📊", items: [{ to: "/", label: "Overview" }] },
    {
        id: "masters",
        label: "Masters",
        icon: "📦",
        items: [
            { to: "/products", label: "Product Master" },
            { to: "/categories", label: "Category Master" },
            { to: "/suppliers", label: "Supplier Master" },
            { to: "/warehouses", label: "Warehouse Master" },
        ],
    },
    { id: "inventory", label: "Inventory", icon: "🏪", items: [{ to: "/inventory", label: "Stock Transactions" }] },
    { id: "security", label: "Administration", icon: "👥", items: [{ to: "/users", label: "User Management" }, { to: "/roles", label: "Role Management" }] },
];
export default function Layout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const currentPath = location.pathname;
    const activeGroup = useMemo(() => menu.find((group) => group.items?.some((item) => item.to === currentPath))?.id ?? "dashboard", [currentPath]);
    const [expanded, setExpanded] = useState({
        dashboard: true,
        masters: activeGroup === "masters",
        inventory: activeGroup === "inventory",
        security: activeGroup === "security",
    });
    const toggleGroup = (id) => setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
    const handleLogout = () => {
        logout();
        navigate("/login");
    };
    return (_jsxs("div", { className: "dashboard-container", children: [_jsxs("nav", { className: "navbar", children: [_jsx("div", { className: "navbar-left", children: _jsx("h1", { className: "navbar-title", children: "\uD83D\uDCE6 Stock Management" }) }), _jsxs("div", { className: "navbar-right", children: [_jsxs("span", { className: "user-info", children: [user?.fullName || user?.username, _jsx("span", { className: "role-badge", children: user?.role })] }), _jsx("button", { className: "logout-button", onClick: handleLogout, children: "Logout" })] })] }), _jsxs("div", { className: "dashboard-main", children: [_jsx("aside", { className: "sidebar", children: _jsx("div", { className: "sidebar-menu", children: menu.map((group) => {
                                const isActive = group.id === activeGroup;
                                return (_jsxs("div", { children: [_jsxs("button", { className: `menu-item ${isActive ? "active" : ""}`, onClick: () => toggleGroup(group.id), children: [_jsx("span", { className: "menu-icon", children: group.icon }), _jsx("span", { className: "menu-label", children: group.label }), !!group.items?.length && _jsx("span", { className: `dropdown-arrow ${expanded[group.id] ? "open" : ""}`, children: "\u25BC" })] }), expanded[group.id] && !!group.items?.length && (_jsx("div", { className: "submenu", children: group.items.map((item) => (_jsx(NavLink, { to: item.to, end: item.to === "/", className: ({ isActive }) => `submenu-item ${isActive ? "active" : ""}`, children: item.label }, item.to))) }))] }, group.id));
                            }) }) }), _jsx("main", { className: "dashboard-wrapper", children: _jsx(Outlet, {}) })] })] }));
}
