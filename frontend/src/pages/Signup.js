import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link } from "react-router-dom";
import { signup, setToken } from "../services/api";
export default function Signup({ onAuth }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("MEMBER");
    const [error, setError] = useState(null);
    const submit = async (event) => {
        event.preventDefault();
        setError(null);
        try {
            const data = await signup({ name, email, password, role });
            setToken(data.token);
            onAuth(data.user);
        }
        catch (err) {
            setError(err.message || "Signup failed");
        }
    };
    return (_jsxs("div", { className: "auth-card", children: [_jsx("h1", { children: "Signup" }), _jsxs("form", { onSubmit: submit, children: [_jsx("label", { children: "Name" }), _jsx("input", { value: name, onChange: (e) => setName(e.target.value), required: true }), _jsx("label", { children: "Email" }), _jsx("input", { value: email, onChange: (e) => setEmail(e.target.value), type: "email", required: true }), _jsx("label", { children: "Password" }), _jsx("input", { value: password, onChange: (e) => setPassword(e.target.value), type: "password", required: true }), _jsx("label", { children: "Role" }), _jsxs("select", { value: role, onChange: (e) => setRole(e.target.value), children: [_jsx("option", { value: "MEMBER", children: "Member" }), _jsx("option", { value: "ADMIN", children: "Admin" })] }), _jsx("button", { type: "submit", children: "Signup" }), error && _jsx("p", { className: "error", children: error })] }), _jsxs("p", { children: ["Have an account? ", _jsx(Link, { to: "/login", children: "Login" })] })] }));
}
