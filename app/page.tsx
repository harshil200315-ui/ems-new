"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "./api";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      await login(email, password);
      router.push("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <form onSubmit={handleSubmit} className="form-card">
        <h1 className="page-title" style={{ fontSize: "22px", marginBottom: "24px" }}>Log in</h1>
        {error && <p className="error-banner">{error}</p>}
        <div className="field-block" style={{ marginBottom: "16px" }}>
          <label className="field-label">Email</label>
          <input className="field-input" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="field-block" style={{ marginBottom: "20px" }}>
          <label className="field-label">Password</label>
          <input className="field-input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button className="btn-primary" style={{ width: "100%" }} type="submit">Log in</button>
      </form>
    </div>
  );
}