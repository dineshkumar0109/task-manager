import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { getCurrentUser } from "./services/api";

export type User = { id: string; name: string; email: string; role: string };

function App() {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem("team-task-user");
    if (stored) {
      setUser(JSON.parse(stored));
    }
  }, []);

  const handleLogin = async (user: User) => {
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

  return (
    <div className="app-shell">
      <Routes>
        <Route path="/login" element={<Login onAuth={handleLogin} />} />
        <Route path="/signup" element={<Signup onAuth={handleLogin} />} />
        <Route path="/" element={user ? <Dashboard user={user} onLogout={handleLogout} /> : <Navigate to="/login" replace />} />
      </Routes>
    </div>
  );
}

export default App;
