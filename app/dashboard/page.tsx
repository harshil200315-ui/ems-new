"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getDepartments, addDepartment } from "../api";
import Navbar from "../Navbar";

export default function DashboardPage() {
  const [departments, setDepartments] = useState([]);
  const [newName, setNewName] = useState("");
  const [error, setError] = useState("");

  async function loadDepartments() {
    try {
      setDepartments(await getDepartments());
    } catch {
      setError("Couldn't reach the server — check the backend is running.");
    }
  }

  useEffect(() => { loadDepartments(); }, []);

  async function handleAdd(e) {
    e.preventDefault();
    if (!newName.trim()) return;
    await addDepartment(newName.trim());
    setNewName("");
    loadDepartments();
  }

  return (
    <div>
      <Navbar />
      <main className="page">
        <h1 className="page-title">Departments</h1>
        <p className="page-subtitle">Select a department to view its teams.</p>
        {error && <p className="error-banner">{error}</p>}

        {departments.length === 0 && !error && (
          <p className="empty-state" style={{ marginBottom: "32px" }}>No departments yet — add one below to get started.</p>
        )}

        <div className="card-grid">
          {departments.map((dept) => (
            <Link key={dept.department_id} href={`/departments/${dept.department_id}`} className="card-link">
              <div className="card-eyebrow">Department</div>
              <div className="card-title">{dept.name}</div>
            </Link>
          ))}
        </div>

        <div className="form-card">
          <h2 className="section-title">Add a department</h2>
          <form onSubmit={handleAdd} className="inline-form">
            <input className="field-input" placeholder="e.g. Engineering" value={newName} onChange={(e) => setNewName(e.target.value)} />
            <button className="btn-primary" style={{ whiteSpace: "nowrap" }} type="submit">Add</button>
          </form>
        </div>
      </main>
    </div>
  );
}