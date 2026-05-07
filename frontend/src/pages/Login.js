import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link } from "react-router-dom";
import { login, setToken } from "../services/api";
export default function Login({ onAuth }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const submit = async (event) => {
        event.preventDefault();
        setError(null);
        try {
            const data = await login({ email, password });
            setToken(data.token);
            onAuth(data.user);
        }
        catch (err) {
            setError(err.message || "Login failed");
        }
    };
    return (_jsxs("div", { className: "auth-card", children: [_jsx("h1", { children: "Login" }), _jsxs("form", { onSubmit: submit, children: [_jsx("label", { children: "Email" }), _jsx("input", { value: email, onChange: (e) => setEmail(e.target.value), type: "email", required: true }), _jsx("label", { children: "Password" }), _jsx("input", { value: password, onChange: (e) => setPassword(e.target.value), type: "password", required: true }), _jsx("button", { type: "submit", children: "Login" }), error && _jsx("p", { className: "error", children: error })] }), _jsxs("p", { children: ["New? ", _jsx(Link, { to: "/signup", children: "Create account" })] })] }));
}
