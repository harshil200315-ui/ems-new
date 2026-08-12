import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link href="/dashboard" className="nav-brand">
        <span style={{ color: "#A0522D" }}>R</span>oster
      </Link>
      <div style={{ display: "flex", gap: "24px" }}>
        <Link href="/dashboard" className="nav-link">Departments</Link>
        <Link href="/all-employees" className="nav-link">All Employees</Link>
        <Link href="/change-password" className="nav-link">Change Password</Link>
      </div>
    </nav>
  );
}