import React from "react";

const STATUS_META = {
	OK: { color: "#16a34a", bg: "rgba(22, 163, 74, 0.08)", icon: "✅" },
	Degraded: { color: "#ca8a04", bg: "rgba(202, 138, 4, 0.08)", icon: "⚠️" },
	Down: { color: "#dc2626", bg: "rgba(220, 38,  38, 0.08)", icon: "🔴" },
};

export default function SystemStatus() {
	const services = [
		{ id: "api", label: "API Gateway", status: "OK", latency: "18ms" },
		{ id: "db", label: "Database", status: "Degraded", latency: "340ms" },
		{ id: "cache", label: "Cache Layer", status: "OK", latency: "2ms" },
		{ id: "auth", label: "Auth Service", status: "OK", latency: "25ms" },
		{ id: "payment", label: "Payment Gateway", status: "OK", latency: "95ms" },
		{ id: "storage", label: "File Storage", status: "OK", latency: "60ms" },
	];

	const overall = services.some(s => s.status === "Down")
		? "Down"
		: services.some(s => s.status === "Degraded")
			? "Degraded"
			: "OK";

	return (
		<div className="system-status">
			<h2>System Status</h2>
			<p style={{ opacity: 0.65, marginBottom: "0.5rem" }}>
				Live health overview of all NovaSure platform services.
			</p>

			<div style={{
				padding: "0.6rem 1.4rem",
				borderRadius: "999px",
				background: STATUS_META[overall].bg,
				color: STATUS_META[overall].color,
				fontWeight: 600,
				fontSize: "0.95rem",
				display: "inline-block",
				marginBottom: "2rem",
			}}>
				{STATUS_META[overall].icon} Overall: {overall}
			</div>

			<div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", width: "100%", maxWidth: "560px" }}>
				{services.map((s) => {
					const meta = STATUS_META[s.status];
					return (
						<div key={s.id} style={{
							display: "flex",
							justifyContent: "space-between",
							alignItems: "center",
							padding: "0.85rem 1.25rem",
							borderRadius: "10px",
							background: meta.bg,
							border: `1px solid ${meta.color}33`,
						}}>
							<span style={{ fontWeight: 500 }}>{s.label}</span>
							<div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
								<span style={{ fontSize: "0.8rem", opacity: 0.6 }}>{s.latency}</span>
								<span style={{ color: meta.color, fontWeight: 600, fontSize: "0.9rem" }}>
									{meta.icon} {s.status}
								</span>
							</div>
						</div>
					);
				})}
			</div>

			<p style={{ marginTop: "1.5rem", fontSize: "0.8rem", opacity: 0.45 }}>
				Last updated: {new Date().toLocaleTimeString()}
			</p>
		</div>
	);
}
