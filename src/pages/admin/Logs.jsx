import React from "react";

const logs = [
	{ id: 1, level: "info", time: "12:30:01", msg: "User arpit@email.com logged in successfully" },
	{ id: 2, level: "info", time: "12:28:45", msg: "New policy application received — SafeLife Plan (User #1042)" },
	{ id: 3, level: "warn", time: "12:25:10", msg: "Database response time elevated: 340ms (threshold: 200ms)" },
	{ id: 4, level: "info", time: "12:22:33", msg: "Product 'Growth Fund A' updated by admin" },
	{ id: 5, level: "error", time: "12:18:55", msg: "Payment processing failed for application #987 — gateway timeout" },
	{ id: 6, level: "warn", time: "12:15:04", msg: "High memory usage detected: 78% (threshold: 75%)" },
	{ id: 7, level: "info", time: "12:10:22", msg: "Scheduled maintenance window completed" },
	{ id: 8, level: "info", time: "12:05:00", msg: "Cache cleared successfully" },
];

const LEVEL_STYLE = {
	info: { color: "#0284c7", bg: "rgba(2, 132, 199, 0.07)", label: "INFO" },
	warn: { color: "#ca8a04", bg: "rgba(202, 138, 4, 0.07)", label: "WARN" },
	error: { color: "#dc2626", bg: "rgba(220, 38,  38, 0.07)", label: "ERROR" },
};

export default function Logs() {
	return (
		<div className="admin-logs">
			<h2>System Logs</h2>
			<p style={{ opacity: 0.65, marginBottom: "1.5rem" }}>
				Real-time events, warnings, and errors from the NovaSure platform.
			</p>
			<ul style={{ width: "100%", maxWidth: "680px" }}>
				{logs.map((l) => {
					const s = LEVEL_STYLE[l.level];
					return (
						<li key={l.id} style={{
							background: s.bg,
							borderLeft: `3px solid ${s.color}`,
							borderRadius: "0 8px 8px 0",
							marginBottom: "0.5rem",
							display: "flex",
							gap: "1rem",
							alignItems: "flex-start",
							padding: "0.75rem 1rem",
							borderBottom: "none",
						}}>
							<span style={{
								color: s.color,
								fontWeight: 700,
								fontSize: "0.75rem",
								minWidth: "42px",
								paddingTop: "2px",
							}}>{s.label}</span>
							<span style={{ opacity: 0.45, fontSize: "0.8rem", minWidth: "55px", paddingTop: "2px" }}>
								{l.time}
							</span>
							<span style={{ fontSize: "0.9rem" }}>{l.msg}</span>
						</li>
					);
				})}
			</ul>
		</div>
	);
}
