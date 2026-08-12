"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getTeams, addTeam } from "../../api";
import Navbar from "../../Navbar";

export default function TeamsPage() {
  const { id } = useParams();
  const [teams, setTeams] = useState([]);
  const [newName, setNewName] = useState("");
  const [error, setError] = useState("");

  async function loadTeams() {
    try {
      setTeams(await getTeams(id));
    } catch {
      setError("Couldn't load teams.");
    }
  }

  useEffect(() => { loadTeams(); }, [id]);

  async function handleAdd(e) {
    e.preventDefault();
    if (!newName.trim()) return;
    await addTeam(newName.trim(), id);
    setNewName("");
    loadTeams();
  }

  return (
    <div>
      <Navbar />
      <main className="page">
        <div className="breadcrumb">
          <Link href="/dashboard">Departments</Link> / Teams
        </div>
        <h1 className="page-title">Teams</h1>
        <p className="page-subtitle">Select a team to view its members.</p>
        {error && <p className="error-banner">{error}</p>}

        {teams.length === 0 && !error && (
          <p className="empty-state mb-8">No teams yet in this department — add one below.</p>
        )}

        <div className="card-grid">
          {teams.map((team) => (
            <Link key={team.team_id} href={`/teams/${team.team_id}`} className="card-link">
              <div className="card-eyebrow">Team</div>
              <div className="card-title">{team.name}</div>
            </Link>
          ))}
        </div>

        <div className="card p-6 max-w-md">
          <h2 className="section-title">Add a team</h2>
          <form onSubmit={handleAdd} className="flex gap-2">
            <input className="field-input" placeholder="e.g. Platform Team" value={newName} onChange={(e) => setNewName(e.target.value)} />
            <button className="btn-primary whitespace-nowrap" type="submit">Add</button>
          </form>
        </div>
      </main>
    </div>
  );
}