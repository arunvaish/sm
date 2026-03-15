import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
export default function LoginPage() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({ username: "admin", password: "Password123!" });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const submit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            setError("");
            await login(form.username, form.password);
            navigate("/");
        }
        catch (err) {
            setError(err?.response?.data?.message || "Login failed.");
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsx("div", { className: "auth-container", children: _jsxs("div", { className: "auth-card", children: [_jsx("h1", { className: "auth-title", children: "Stock Management System" }), _jsx("h2", { className: "auth-subtitle", children: "Login" }), error && _jsx("div", { className: "error-message", children: error }), _jsxs("form", { className: "auth-form", onSubmit: submit, children: [_jsxs("div", { className: "form-group", children: [_jsx("label", { className: "form-label", children: "Username" }), _jsx("input", { className: "form-input", value: form.username, onChange: (e) => setForm({ ...form, username: e.target.value }) })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { className: "form-label", children: "Password" }), _jsx("input", { className: "form-input", type: "password", value: form.password, onChange: (e) => setForm({ ...form, password: e.target.value }) })] }), _jsx("button", { className: "submit-button", type: "submit", disabled: loading, children: loading ? "Logging in..." : "Login" })] }), _jsxs("div", { className: "demo-credentials", children: [_jsx("strong", { children: "Demo Credentials" }), _jsx("br", {}), "admin / Password123!", _jsx("br", {}), "manager / Manager123!", _jsx("br", {}), "staff / Staff123!"] })] }) }));
}
