"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getEmployees, addEmployee } from "../../api";
import Navbar from "../../Navbar";

export default function EmployeesPage() {
  const { id } = useParams();
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "", email: "", phone: "", role: "", status: "active", salary: "",
  });

  async function loadEmployees() {
    try {
      setEmployees(await getEmployees(id));
    } catch {
      setError("Couldn't load employees.");
    }
  }

  useEffect(() => { loadEmployees(); }, [id]);

  async function handleAdd(e) {
    e.preventDefault();
    setError("");
    try {
      await addEmployee({ ...form, team_id: Number(id), salary: Number(form.salary) });
      setForm({ name: "", email: "", phone: "", role: "", status: "active", salary: "" });
      loadEmployees();
    } catch {
      setError("Couldn't add employee — check the email isn't already used.");
    }
  }

  return (
    <div>
      <Navbar />
      <main className="page">
        <div className="breadcrumb">
          <Link href="/dashboard">Departments</Link> / Team Members
        </div>
        <h1 className="page-title">Team Members</h1>
        <p className="page-subtitle">Everyone currently on this team.</p>
        {error && <p className="error-banner">{error}</p>}

        <div className="table-card">
          {employees.length === 0 ? (
            <p className="empty-state">No employees on this team yet — add one below.</p>
          ) : (
            <table className="table-base">
              <thead>
                <tr>
                  <th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Status</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) => (
                  <tr key={emp.employee_id}>
                    <td>{emp.employee_id}</td>
                    <td>
                      <Link href={`/employees/${emp.employee_id}`} style={{ color: "#A0522D", fontWeight: 500, textDecoration: "none" }}>
                        {emp.name}
                      </Link>
                    </td>
                    <td>{emp.email}</td>
                    <td>{emp.phone}</td>
                    <td>{emp.role}</td>
                    <td>
                      <span className={emp.status === "active" ? "badge-active" : "badge-inactive"}>
                        {emp.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="form-card-wide">
          <h2 className="section-title">Add employee</h2>
          <form onSubmit={handleAdd}>
            <div className="form-grid">
              <div className="field-block">
                <label className="field-label">Name</label>
                <input className="field-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div className="field-block">
                <label className="field-label">Email</label>
                <input className="field-input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              </div>
              <div className="field-block">
                <label className="field-label">Phone</label>
                <input className="field-input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
              </div>
              <div className="field-block">
                <label className="field-label">Role</label>
                <input className="field-input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} required />
              </div>
              <div className="field-block">
                <label className="field-label">Status</label>
                <select className="field-input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <div className="field-block">
                <label className="field-label">Salary</label>
                <input className="field-input" type="number" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} required />
              </div>
            </div>
            <button className="btn-primary" style={{ width: "100%" }} type="submit">Add employee</button>
          </form>
        </div>
      </main>
    </div>
  );
}