import React, { useState } from "react";
import { Link } from "react-router-dom";
import { login, setToken } from "../services/api";
import type { User } from "../App";

interface LoginProps {
  onAuth: (user: User) => void;
}

export default function Login({ onAuth }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    try {
      const data = await login({ email, password });
      setToken(data.token);
      onAuth(data.user);
    } catch (err: any) {
      setError(err.message || "Login failed");
    }
  };

  return (
    <div className="auth-card">
      <h1>Login</h1>
      <form onSubmit={submit}>
        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
        <label>Password</label>
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
        <button type="submit">Login</button>
        {error && <p className="error">{error}</p>}
      </form>
      <p>
        New? <Link to="/signup">Create account</Link>
      </p>
    </div>
  );
}
