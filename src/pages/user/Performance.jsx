import React from "react";

const metrics = [
	{ label: "Avg Response Time", value: "120ms", sub: "↓ 18% from last week", good: true },
	{ label: "Error Rate", value: "0.3%", sub: "↑ 0.05% from last week", good: false },
	{ label: "Throughput", value: "240 req/s", sub: "↑ 12% from last week", good: true },
	{ label: "Uptime", value: "99.97%", sub: "Last 30 days", good: true },
	{ label: "Active Users", value: "1,842", sub: "Right now", good: true },
	{ label: "Avg Session Length", value: "4m 32s", sub: "↑ 8% from last week", good: true },
];

export default function Performance() {
	return (
		<div className="performance">
			<h2>Performance Overview</h2>
			<p style={{ opacity: 0.65, marginBottom: "2rem" }}>
				Key metrics from the NovaSure platform over the last 7 days.
			</p>

			<div style={{
				display: "grid",
				gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
				gap: "1rem",
				width: "100%",
				maxWidth: "700px",
			}}>
				{metrics.map((m) => (
					<div key={m.label} style={{
						background: "rgba(79, 70, 229, 0.05)",
						border: "1px solid rgba(79, 70, 229, 0.15)",
						borderRadius: "12px",
						padding: "1.25rem 1rem",
						textAlign: "center",
					}}>
						<div style={{ fontSize: "1.8rem", fontWeight: 700, color: "var(--color-primary)" }}>
							{m.value}
						</div>
						<div style={{ fontWeight: 600, fontSize: "0.85rem", margin: "0.3rem 0 0.2rem" }}>
							{m.label}
						</div>
						<div style={{ fontSize: "0.75rem", color: m.good ? "#16a34a" : "#dc2626" }}>
							{m.sub}
						</div>
					</div>
				))}
			</div>

			<p style={{ marginTop: "2rem", fontSize: "0.8rem", opacity: 0.4 }}>
				Data refreshes every 60 seconds.
			</p>
		</div>
	);
}
