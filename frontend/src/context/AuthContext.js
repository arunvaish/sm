import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import client from "../api/client";
const AuthContext = createContext(undefined);
export function AuthProvider({ children }) {
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [user, setUser] = useState(null);
    useEffect(() => {
        if (!token)
            return;
        client.get("/auth/me")
            .then((res) => setUser(res.data.data))
            .catch(() => logout());
    }, [token]);
    const login = async (username, password) => {
        const res = await client.post("/auth/login", { username, password });
        const authToken = res.data.data.token;
        localStorage.setItem("token", authToken);
        setToken(authToken);
        setUser(res.data.data.user);
    };
    const logout = () => {
        localStorage.removeItem("token");
        setToken(null);
        setUser(null);
    };
    const value = useMemo(() => ({ user, token, login, logout }), [user, token]);
    return _jsx(AuthContext.Provider, { value: value, children: children });
}
export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx)
        throw new Error("AuthContext not found");
    return ctx;
}
