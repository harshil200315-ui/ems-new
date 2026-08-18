"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getEmployee, updateEmployee } from "../../../api";
import Navbar from "../../../Navbar";

export default function EditEmployeePage() {
  const { id } = useParams();
  const router = useRouter();
  const [form, setForm] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getEmployee(id).then((emp) =>
      setForm({ name: emp.name, email: emp.email, phone: emp.phone, role: emp.role, status: emp.status, salary: emp.salary })
    ).catch(() => setError("Couldn't load this employee."));
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await updateEmployee(id, { ...form, salary: Number(form.salary) });
      router.push(`/employees/${id}`);
    } catch (err) {
      setError(err.message);
    }
  }

  if (!form) return <div><Navbar /><main className="page">{error || "Loading…"}</main></div>;

  return (
    <div>
      <Navbar />
      <main className="page" style={{ maxWidth: "480px" }}>
        <h1 className="page-title">Edit Employee</h1>
        {error && <p className="error-banner">{error}</p>}
        <div className="form-card">
          <form onSubmit={handleSubmit}>
            <div className="field-block" style={{ marginBottom: "12px" }}>
              <label className="field-label">Name</label>
              <input className="field-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="field-block" style={{ marginBottom: "12px" }}>
              <label className="field-label">Email</label>
              <input className="field-input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="field-block" style={{ marginBottom: "12px" }}>
              <label className="field-label">Phone</label>
              <input className="field-input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div className="field-block" style={{ marginBottom: "12px" }}>
              <label className="field-label">Role</label>
              <input className="field-input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
            </div>
            <div className="field-block" style={{ marginBottom: "12px" }}>
              <label className="field-label">Status</label>
              <select className="field-input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <div className="field-block" style={{ marginBottom: "16px" }}>
              <label className="field-label">Salary</label>
              <input className="field-input" type="number" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} />
            </div>
            <button className="btn-primary" style={{ width: "100%" }} type="submit">Save changes</button>
          </form>
        </div>
      </main>
    </div>
  );
}