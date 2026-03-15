import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import client from "../api/client";
export default function WarehousesPage() {
    const [items, setItems] = useState([]);
    const [form, setForm] = useState({ code: "", name: "", location: "", description: "" });
    const [message, setMessage] = useState(null);
    const load = () => client.get("/warehouses").then((res) => setItems(res.data.data));
    useEffect(() => { load(); }, []);
    const submit = async (e) => {
        e.preventDefault();
        try {
            await client.post("/warehouses", form);
            setMessage({ type: "success", text: "Warehouse saved successfully." });
            setForm({ code: "", name: "", location: "", description: "" });
            load();
        }
        catch (err) {
            setMessage({ type: "error", text: err?.response?.data?.message || "Unable to save warehouse." });
        }
    };
    return (_jsxs("div", { className: "page-grid", children: [_jsxs("section", { className: "store-content", children: [_jsxs("div", { className: "content-header", children: [_jsx("h2", { children: "Warehouse Master" }), _jsx("div", { className: "header-actions", children: _jsx("button", { className: "btn-primary", type: "submit", form: "warehouse-form", children: "Save Warehouse" }) })] }), _jsxs("div", { className: "page-body", children: [message && _jsx("div", { className: message.type === "success" ? "message-success" : "message-error", children: message.text }), _jsxs("form", { id: "warehouse-form", className: "form-grid", onSubmit: submit, children: [_jsxs("div", { className: "field-row", children: [_jsx("label", { children: "Warehouse Code" }), _jsx("input", { className: "form-input", value: form.code, onChange: (e) => setForm({ ...form, code: e.target.value }) })] }), _jsxs("div", { className: "field-row", children: [_jsx("label", { children: "Warehouse Name" }), _jsx("input", { className: "form-input", value: form.name, onChange: (e) => setForm({ ...form, name: e.target.value }) })] }), _jsxs("div", { className: "field-row", children: [_jsx("label", { children: "Location" }), _jsx("input", { className: "form-input", value: form.location, onChange: (e) => setForm({ ...form, location: e.target.value }) })] }), _jsxs("div", { className: "field-row", children: [_jsx("label", { children: "Description" }), _jsx("textarea", { className: "form-textarea", value: form.description, onChange: (e) => setForm({ ...form, description: e.target.value }) })] })] })] })] }), _jsxs("section", { className: "store-content", children: [_jsx("div", { className: "content-header", children: _jsx("h2", { children: "Warehouse List" }) }), _jsx("div", { className: "table-container", children: _jsxs("table", { className: "data-table", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Code" }), _jsx("th", { children: "Name" }), _jsx("th", { children: "Location" }), _jsx("th", { children: "Description" })] }) }), _jsx("tbody", { children: items.map((item) => _jsxs("tr", { children: [_jsx("td", { children: item.code }), _jsx("td", { children: item.name }), _jsx("td", { children: item.location || "-" }), _jsx("td", { children: item.description || "-" })] }, item.id)) })] }) })] })] }));
}
