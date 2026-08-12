"use client";

import { useState } from "react";
import Link from "next/link";
import { changePassword } from "../api";
import Navbar from "../Navbar";

export default function ChangePasswordPage() {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (newPassword !== confirmPassword) {
      setError("New password and confirmation don't match.");
      return;
    }
    if (newPassword.length < 6) {
      setError("New password should be at least 6 characters.");
      return;
    }

    try {
      await changePassword(newPassword);
      setSuccess("Password updated successfully.");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <Navbar />
      <main className="page" style={{ maxWidth: "480px" }}>
        <div className="breadcrumb">
          <Link href="/dashboard">Departments</Link> / Change Password
        </div>
        <h1 className="page-title">Change Password</h1>
        <p className="page-subtitle">Update your admin login password.</p>

        {error && <p className="error-banner">{error}</p>}
        {success && (
          <p style={{ backgroundColor: "#EAF0E8", color: "#4A6142", border: "1px solid #C9DAC2", borderRadius: "8px", padding: "12px 16px", fontSize: "14px", marginBottom: "24px" }}>
            {success}
          </p>
        )}

        <div className="form-card">
          <form onSubmit={handleSubmit}>
            <div className="field-block" style={{ marginBottom: "16px" }}>
              <label className="field-label">New password</label>
              <input className="field-input" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
            </div>
            <div className="field-block" style={{ marginBottom: "20px" }}>
              <label className="field-label">Confirm new password</label>
              <input className="field-input" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
            </div>
            <button className="btn-primary" style={{ width: "100%" }} type="submit">Update password</button>
          </form>
        </div>
      </main>
    </div>
  );
}