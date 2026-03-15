import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import client from "../api/client";
export default function SuppliersPage() {
    const [items, setItems] = useState([]);
    const [form, setForm] = useState({ code: "", name: "", contactPerson: "", email: "", phone: "", address: "", gstin: "" });
    const [message, setMessage] = useState(null);
    const load = () => client.get("/suppliers").then((res) => setItems(res.data.data));
    useEffect(() => { load(); }, []);
    const submit = async (e) => {
        e.preventDefault();
        try {
            await client.post("/suppliers", form);
            setMessage({ type: "success", text: "Supplier saved successfully." });
            setForm({ code: "", name: "", contactPerson: "", email: "", phone: "", address: "", gstin: "" });
            load();
        }
        catch (err) {
            setMessage({ type: "error", text: err?.response?.data?.message || "Unable to save supplier." });
        }
    };
    return (_jsxs("div", { className: "page-grid", children: [_jsxs("section", { className: "store-content", children: [_jsxs("div", { className: "content-header", children: [_jsx("h2", { children: "Supplier Master" }), _jsx("div", { className: "header-actions", children: _jsx("button", { className: "btn-primary", type: "submit", form: "supplier-form", children: "Save Supplier" }) })] }), _jsxs("div", { className: "page-body", children: [message && _jsx("div", { className: message.type === "success" ? "message-success" : "message-error", children: message.text }), _jsxs("form", { id: "supplier-form", className: "form-grid", onSubmit: submit, children: [_jsxs("div", { className: "field-row", children: [_jsx("label", { children: "Supplier Code" }), _jsx("input", { className: "form-input", value: form.code, onChange: (e) => setForm({ ...form, code: e.target.value }) })] }), _jsxs("div", { className: "field-row", children: [_jsx("label", { children: "Supplier Name" }), _jsx("input", { className: "form-input", value: form.name, onChange: (e) => setForm({ ...form, name: e.target.value }) })] }), _jsxs("div", { className: "field-row", children: [_jsx("label", { children: "Contact Person" }), _jsx("input", { className: "form-input", value: form.contactPerson, onChange: (e) => setForm({ ...form, contactPerson: e.target.value }) })] }), _jsxs("div", { className: "field-row", children: [_jsx("label", { children: "Email" }), _jsx("input", { className: "form-input", type: "email", value: form.email, onChange: (e) => setForm({ ...form, email: e.target.value }) })] }), _jsxs("div", { className: "field-row", children: [_jsx("label", { children: "Phone" }), _jsx("input", { className: "form-input", value: form.phone, onChange: (e) => setForm({ ...form, phone: e.target.value }) })] }), _jsxs("div", { className: "field-row", children: [_jsx("label", { children: "GSTIN" }), _jsx("input", { className: "form-input", value: form.gstin, onChange: (e) => setForm({ ...form, gstin: e.target.value }) })] }), _jsxs("div", { className: "field-row", children: [_jsx("label", { children: "Address" }), _jsx("textarea", { className: "form-textarea", value: form.address, onChange: (e) => setForm({ ...form, address: e.target.value }) })] })] })] })] }), _jsxs("section", { className: "store-content", children: [_jsx("div", { className: "content-header", children: _jsx("h2", { children: "Supplier List" }) }), _jsx("div", { className: "table-container", children: _jsxs("table", { className: "data-table", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Code" }), _jsx("th", { children: "Name" }), _jsx("th", { children: "Contact Person" }), _jsx("th", { children: "Phone" }), _jsx("th", { children: "Email" })] }) }), _jsx("tbody", { children: items.map((item) => _jsxs("tr", { children: [_jsx("td", { children: item.code }), _jsx("td", { children: item.name }), _jsx("td", { children: item.contactPerson || "-" }), _jsx("td", { children: item.phone || "-" }), _jsx("td", { children: item.email || "-" })] }, item.id)) })] }) })] })] }));
}
