import { useMemo, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

interface MenuGroup {
  id: string;
  label: string;
  icon: string;
  items?: Array<{ to: string; label: string }>;
}

const menu: MenuGroup[] = [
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
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    dashboard: true,
    masters: activeGroup === "masters",
    inventory: activeGroup === "inventory",
    security: activeGroup === "security",
  });

  const toggleGroup = (id: string) => setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <div className="navbar-left">
          <h1 className="navbar-title">📦 Stock Management</h1>
        </div>
        <div className="navbar-right">
          <span className="user-info">
            {user?.fullName || user?.username}
            <span className="role-badge">{user?.role}</span>
          </span>
          <button className="logout-button" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="dashboard-main">
        <aside className="sidebar">
          <div className="sidebar-menu">
            {menu.map((group) => {
              const isActive = group.id === activeGroup;
              return (
                <div key={group.id}>
                  <button className={`menu-item ${isActive ? "active" : ""}`} onClick={() => toggleGroup(group.id)}>
                    <span className="menu-icon">{group.icon}</span>
                    <span className="menu-label">{group.label}</span>
                    {!!group.items?.length && <span className={`dropdown-arrow ${expanded[group.id] ? "open" : ""}`}>▼</span>}
                  </button>
                  {expanded[group.id] && !!group.items?.length && (
                    <div className="submenu">
                      {group.items.map((item) => (
                        <NavLink
                          key={item.to}
                          to={item.to}
                          end={item.to === "/"}
                          className={({ isActive }) => `submenu-item ${isActive ? "active" : ""}`}
                        >
                          {item.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>

        <main className="dashboard-wrapper">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
