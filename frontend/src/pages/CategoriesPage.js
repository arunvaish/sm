import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import client from "../api/client";
export default function CategoriesPage() {
    const [items, setItems] = useState([]);
    const [form, setForm] = useState({ code: "", name: "", description: "" });
    const [message, setMessage] = useState(null);
    const load = () => client.get("/categories").then((res) => setItems(res.data.data));
    useEffect(() => { load(); }, []);
    const submit = async (e) => {
        e.preventDefault();
        try {
            await client.post("/categories", form);
            setMessage({ type: "success", text: "Category saved successfully." });
            setForm({ code: "", name: "", description: "" });
            load();
        }
        catch (err) {
            setMessage({ type: "error", text: err?.response?.data?.message || "Unable to save category." });
        }
    };
    return (_jsxs("div", { className: "page-grid", children: [_jsxs("section", { className: "store-content", children: [_jsxs("div", { className: "content-header", children: [_jsx("h2", { children: "Category Master" }), _jsx("div", { className: "header-actions", children: _jsx("button", { className: "btn-primary", type: "submit", form: "category-form", children: "Save Category" }) })] }), _jsxs("div", { className: "page-body", children: [message && _jsx("div", { className: message.type === "success" ? "message-success" : "message-error", children: message.text }), _jsxs("form", { id: "category-form", className: "form-grid", onSubmit: submit, children: [_jsxs("div", { className: "field-row", children: [_jsx("label", { children: "Category Code" }), _jsx("input", { className: "form-input", value: form.code, onChange: (e) => setForm({ ...form, code: e.target.value }) })] }), _jsxs("div", { className: "field-row", children: [_jsx("label", { children: "Category Name" }), _jsx("input", { className: "form-input", value: form.name, onChange: (e) => setForm({ ...form, name: e.target.value }) })] }), _jsxs("div", { className: "field-row", children: [_jsx("label", { children: "Description" }), _jsx("textarea", { className: "form-textarea", value: form.description, onChange: (e) => setForm({ ...form, description: e.target.value }) })] })] })] })] }), _jsxs("section", { className: "store-content", children: [_jsx("div", { className: "content-header", children: _jsx("h2", { children: "Existing Categories" }) }), _jsx("div", { className: "table-container", children: _jsxs("table", { className: "data-table", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Code" }), _jsx("th", { children: "Name" }), _jsx("th", { children: "Description" })] }) }), _jsx("tbody", { children: items.map((item) => _jsxs("tr", { children: [_jsx("td", { children: item.code }), _jsx("td", { children: item.name }), _jsx("td", { children: item.description || "-" })] }, item.id)) })] }) })] })] }));
}
