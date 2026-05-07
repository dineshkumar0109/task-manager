import React, { useState } from "react";
import { Link } from "react-router-dom";
import { signup, setToken } from "../services/api";
import type { User } from "../App";

interface SignupProps {
  onAuth: (user: User) => void;
}

export default function Signup({ onAuth }: SignupProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("MEMBER");
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    try {
      const data = await signup({ name, email, password, role });
      setToken(data.token);
      onAuth(data.user);
    } catch (err: any) {
      setError(err.message || "Signup failed");
    }
  };

  return (
    <div className="auth-card">
      <h1>Signup</h1>
      <form onSubmit={submit}>
        <label>Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} required />
        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
        <label>Password</label>
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
        <label>Role</label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="MEMBER">Member</option>
          <option value="ADMIN">Admin</option>
        </select>
        <button type="submit">Signup</button>
        {error && <p className="error">{error}</p>}
      </form>
      <p>
        Have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}
