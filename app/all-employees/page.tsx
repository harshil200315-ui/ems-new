"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getAllEmployees } from "../api";
import Navbar from "../Navbar";

export default function AllEmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState("");

  async function loadAll() {
    try {
      setEmployees(await getAllEmployees());
    } catch (err) {
      setError(err.message || "Couldn't load employees.");
    }
  }

  useEffect(() => { loadAll(); }, []);

  return (
    <div>
      <Navbar />
      <main className="page" style={{ maxWidth: "1100px" }}>
        <div className="breadcrumb">
          <Link href="/dashboard">Departments</Link> / All Employees
        </div>
        <h1 className="page-title">All Employees</h1>
        <p className="page-subtitle">Every employee across every department and team.</p>
        {error && <p className="error-banner">{error}</p>}

        <div className="table-card">
          {employees.length === 0 && !error ? (
            <p className="empty-state">No employees yet.</p>
          ) : (
            <table className="table-base">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Team</th>
                  <th>Department</th>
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
                    <td>{emp.team?.name || "—"}</td>
                    <td>{emp.team?.department?.name || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  );
}