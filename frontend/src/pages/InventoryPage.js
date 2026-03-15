import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import client from "../api/client";
export default function InventoryPage() {
    const [balances, setBalances] = useState([]);
    const [transactions, setTransactions] = useState([]);
    const [products, setProducts] = useState([]);
    const [warehouses, setWarehouses] = useState([]);
    const [form, setForm] = useState({ productId: "", warehouseId: "", movementType: "OPENING", quantity: 1, remarks: "" });
    const [message, setMessage] = useState(null);
    const load = () => {
        client.get("/inventory/balances").then((res) => setBalances(res.data.data));
        client.get("/inventory/transactions").then((res) => setTransactions(res.data.data));
        client.get("/products").then((res) => setProducts(res.data.data));
        client.get("/warehouses").then((res) => setWarehouses(res.data.data));
    };
    useEffect(() => { load(); }, []);
    const submit = async (e) => {
        e.preventDefault();
        try {
            await client.post("/inventory/transactions", { ...form, productId: Number(form.productId), warehouseId: Number(form.warehouseId), quantity: Number(form.quantity) });
            setMessage({ type: "success", text: "Inventory transaction saved successfully." });
            setForm({ productId: "", warehouseId: "", movementType: "OPENING", quantity: 1, remarks: "" });
            load();
        }
        catch (err) {
            setMessage({ type: "error", text: err?.response?.data?.message || "Unable to save transaction." });
        }
    };
    return (_jsxs("div", { className: "stack", children: [_jsxs("section", { className: "store-content", children: [_jsxs("div", { className: "content-header", children: [_jsx("h2", { children: "Stock Transactions" }), _jsx("div", { className: "header-actions", children: _jsx("button", { className: "btn-primary", type: "submit", form: "inventory-form", children: "Save Transaction" }) })] }), _jsxs("div", { className: "page-body", children: [message && _jsx("div", { className: message.type === "success" ? "message-success" : "message-error", children: message.text }), _jsxs("form", { id: "inventory-form", className: "form-grid", onSubmit: submit, children: [_jsxs("div", { className: "field-row", children: [_jsx("label", { children: "Product" }), _jsxs("select", { className: "form-select", value: form.productId, onChange: (e) => setForm({ ...form, productId: e.target.value }), children: [_jsx("option", { value: "", children: "Select product" }), products.map((p) => _jsx("option", { value: p.id, children: p.name }, p.id))] })] }), _jsxs("div", { className: "field-row", children: [_jsx("label", { children: "Warehouse" }), _jsxs("select", { className: "form-select", value: form.warehouseId, onChange: (e) => setForm({ ...form, warehouseId: e.target.value }), children: [_jsx("option", { value: "", children: "Select warehouse" }), warehouses.map((w) => _jsx("option", { value: w.id, children: w.name }, w.id))] })] }), _jsxs("div", { className: "field-row", children: [_jsx("label", { children: "Movement Type" }), _jsxs("select", { className: "form-select", value: form.movementType, onChange: (e) => setForm({ ...form, movementType: e.target.value }), children: [_jsx("option", { children: "OPENING" }), _jsx("option", { children: "PURCHASE_IN" }), _jsx("option", { children: "SALES_OUT" }), _jsx("option", { children: "TRANSFER_IN" }), _jsx("option", { children: "TRANSFER_OUT" }), _jsx("option", { children: "ADJUSTMENT_IN" }), _jsx("option", { children: "ADJUSTMENT_OUT" })] })] }), _jsxs("div", { className: "field-row", children: [_jsx("label", { children: "Quantity" }), _jsx("input", { className: "form-input", type: "number", value: form.quantity, onChange: (e) => setForm({ ...form, quantity: e.target.value }) })] }), _jsxs("div", { className: "field-row", children: [_jsx("label", { children: "Remarks" }), _jsx("textarea", { className: "form-textarea", value: form.remarks, onChange: (e) => setForm({ ...form, remarks: e.target.value }) })] })] })] })] }), _jsxs("section", { className: "store-content", children: [_jsx("div", { className: "content-header", children: _jsx("h2", { children: "Inventory Balance" }) }), _jsx("div", { className: "table-container", children: _jsxs("table", { className: "data-table", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Product" }), _jsx("th", { children: "Warehouse" }), _jsx("th", { children: "Quantity" })] }) }), _jsx("tbody", { children: balances.map((b) => _jsxs("tr", { children: [_jsx("td", { children: b.product?.name }), _jsx("td", { children: b.warehouse?.name }), _jsx("td", { children: b.quantity })] }, b.id)) })] }) })] }), _jsxs("section", { className: "store-content", children: [_jsx("div", { className: "content-header", children: _jsx("h2", { children: "Recent Transactions" }) }), _jsx("div", { className: "table-container", children: _jsxs("table", { className: "data-table", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Product" }), _jsx("th", { children: "Warehouse" }), _jsx("th", { children: "Type" }), _jsx("th", { children: "Qty" }), _jsx("th", { children: "Balance After" }), _jsx("th", { children: "Created By" })] }) }), _jsx("tbody", { children: transactions.map((t) => _jsxs("tr", { children: [_jsx("td", { children: t.product?.name }), _jsx("td", { children: t.warehouse?.name }), _jsx("td", { children: _jsx("span", { className: "badge badge-info", children: t.movementType }) }), _jsx("td", { children: t.quantity }), _jsx("td", { children: t.balanceAfterTransaction }), _jsx("td", { children: t.createdBy?.username || "-" })] }, t.id)) })] }) })] })] }));
}
