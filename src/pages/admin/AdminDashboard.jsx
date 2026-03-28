import React from "react";
import { Link } from "react-router-dom";

const stats = [
	{ label: "Total Users", value: "3,218", icon: "👤" },
	{ label: "Active Policies", value: "1,540", icon: "📋" },
	{ label: "Schemes Listed", value: "12", icon: "📑" },
	{ label: "Applications Today", value: "47", icon: "✅" },
];

const adminLinks = [
	{ to: "/admin/logs", label: "View System Logs", desc: "Inspect events, warnings and errors", icon: "📝" },
	{ to: "/admin/settings", label: "Admin Settings", desc: "Configure platform and manage users", icon: "⚙️" },
	{ to: "/admin/manage-products", label: "Manage Products", desc: "Add, edit or remove insurance schemes", icon: "🏦" },
];

export default function AdminDashboard() {
	return (
		<div className="admin-dashboard">
			<h2>Admin Dashboard</h2>
			<p style={{ opacity: 0.65, marginBottom: "1.5rem" }}>
				Welcome back, Admin. Here's an at-a-glance view of the NovaSure platform.
			</p>

			<div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center", marginBottom: "2rem" }}>
				{stats.map((s) => (
					<div key={s.label} style={{
						background: "rgba(79, 70, 229, 0.06)",
						border: "1px solid rgba(79, 70, 229, 0.18)",
						borderRadius: "12px",
						padding: "1rem 1.5rem",
						minWidth: "130px",
						textAlign: "center",
					}}>
						<div style={{ fontSize: "1.5rem" }}>{s.icon}</div>
						<div style={{ fontSize: "1.6rem", fontWeight: 700, color: "var(--color-primary)" }}>{s.value}</div>
						<div style={{ fontSize: "0.8rem", opacity: 0.65 }}>{s.label}</div>
					</div>
				))}
			</div>

			<div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", width: "100%", maxWidth: "500px" }}>
				{adminLinks.map((l) => (
					<Link key={l.to} to={l.to} style={{
						display: "flex",
						alignItems: "center",
						gap: "1rem",
						textDecoration: "none",
						color: "inherit",
						padding: "1rem 1.25rem",
						background: "rgba(79, 70, 229, 0.04)",
						border: "1px solid rgba(79, 70, 229, 0.15)",
						borderRadius: "10px",
						transition: "background 0.2s",
					}}>
						<span style={{ fontSize: "1.5rem" }}>{l.icon}</span>
						<div>
							<div style={{ fontWeight: 600 }}>{l.label}</div>
							<div style={{ fontSize: "0.82rem", opacity: 0.6 }}>{l.desc}</div>
						</div>
					</Link>
				))}
			</div>
		</div>
	);
}
