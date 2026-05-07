import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
function App() {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();
    useEffect(() => {
        const stored = localStorage.getItem("team-task-user");
        if (stored) {
            setUser(JSON.parse(stored));
        }
    }, []);
    const handleLogin = async (user) => {
        setUser(user);
        localStorage.setItem("team-task-user", JSON.stringify(user));
        navigate("/");
    };
    const handleLogout = () => {
        setUser(null);
        localStorage.removeItem("team-task-user");
        localStorage.removeItem("team-task-token");
        navigate("/login");
    };
    return (_jsx("div", { className: "app-shell", children: _jsxs(Routes, { children: [_jsx(Route, { path: "/login", element: _jsx(Login, { onAuth: handleLogin }) }), _jsx(Route, { path: "/signup", element: _jsx(Signup, { onAuth: handleLogin }) }), _jsx(Route, { path: "/", element: user ? _jsx(Dashboard, { user: user, onLogout: handleLogout }) : _jsx(Navigate, { to: "/login", replace: true }) })] }) }));
}
export default App;
