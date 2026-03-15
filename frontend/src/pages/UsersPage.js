import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import client from "../api/client";
export default function UsersPage() {
    const [users, setUsers] = useState([]);
    const [form, setForm] = useState({ fullName: "", username: "", email: "", phone: "", password: "", role: "STAFF" });
    const [message, setMessage] = useState(null);
    const load = () => client.get("/users").then((res) => setUsers(res.data.data));
    useEffect(() => { load(); }, []);
    const submit = async (e) => {
        e.preventDefault();
        try {
            await client.post("/users", form);
            setMessage({ type: "success", text: "User created successfully." });
            setForm({ fullName: "", username: "", email: "", phone: "", password: "", role: "STAFF" });
            load();
        }
        catch (err) {
            setMessage({ type: "error", text: err?.response?.data?.message || "Unable to create user." });
        }
    };
    const badgeClass = (status) => status === "ACTIVE" ? "badge badge-active" : "badge badge-inactive";
    return (_jsxs("div", { className: "page-grid", children: [_jsxs("section", { className: "store-content", children: [_jsxs("div", { className: "content-header", children: [_jsx("h2", { children: "User Management" }), _jsx("div", { className: "header-actions", children: _jsx("button", { className: "btn-primary", type: "submit", form: "user-form", children: "Create User" }) })] }), _jsxs("div", { className: "page-body", children: [message && _jsx("div", { className: message.type === "success" ? "message-success" : "message-error", children: message.text }), _jsxs("form", { id: "user-form", className: "form-grid", onSubmit: submit, children: [_jsxs("div", { className: "field-row", children: [_jsx("label", { children: "Full Name" }), _jsx("input", { className: "form-input", value: form.fullName, onChange: (e) => setForm({ ...form, fullName: e.target.value }) })] }), _jsxs("div", { className: "field-row", children: [_jsx("label", { children: "Username" }), _jsx("input", { className: "form-input", value: form.username, onChange: (e) => setForm({ ...form, username: e.target.value }) })] }), _jsxs("div", { className: "field-row", children: [_jsx("label", { children: "Email" }), _jsx("input", { className: "form-input", type: "email", value: form.email, onChange: (e) => setForm({ ...form, email: e.target.value }) })] }), _jsxs("div", { className: "field-row", children: [_jsx("label", { children: "Phone" }), _jsx("input", { className: "form-input", value: form.phone, onChange: (e) => setForm({ ...form, phone: e.target.value }) })] }), _jsxs("div", { className: "field-row", children: [_jsx("label", { children: "Password" }), _jsx("input", { className: "form-input", type: "password", value: form.password, onChange: (e) => setForm({ ...form, password: e.target.value }) })] }), _jsxs("div", { className: "field-row", children: [_jsx("label", { children: "Role" }), _jsxs("select", { className: "form-select", value: form.role, onChange: (e) => setForm({ ...form, role: e.target.value }), children: [_jsx("option", { value: "ADMIN", children: "ADMIN" }), _jsx("option", { value: "MANAGER", children: "MANAGER" }), _jsx("option", { value: "STAFF", children: "STAFF" })] })] })] })] })] }), _jsxs("section", { className: "store-content", children: [_jsx("div", { className: "content-header", children: _jsx("h2", { children: "Existing Users" }) }), _jsx("div", { className: "table-container", children: _jsxs("table", { className: "data-table", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Full Name" }), _jsx("th", { children: "Username" }), _jsx("th", { children: "Email" }), _jsx("th", { children: "Role" }), _jsx("th", { children: "Status" })] }) }), _jsx("tbody", { children: users.map((item) => _jsxs("tr", { children: [_jsx("td", { children: item.fullName }), _jsx("td", { children: item.username }), _jsx("td", { children: item.email }), _jsx("td", { children: _jsx("span", { className: "badge badge-info", children: item.role }) }), _jsx("td", { children: _jsx("span", { className: badgeClass(item.status), children: item.status }) })] }, item.id)) })] }) })] })] }));
}
