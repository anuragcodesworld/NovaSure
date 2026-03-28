import React, { useState } from "react";

export default function Settings() {
	const [emailNotifs, setEmailNotifs] = useState(true);
	const [maint, setMaint] = useState(false);
	const [saved, setSaved] = useState(false);

	function handleSave() {
		setSaved(true);
		setTimeout(() => setSaved(false), 2500);
	}

	return (
		<div className="admin-settings">
			<h2>Platform Settings</h2>
			<p style={{ opacity: 0.65, marginBottom: "2rem" }}>
				Configure NovaSure platform preferences and administrative options.
			</p>

			<div style={{ display: "flex", flexDirection: "column", gap: "1rem", width: "100%", maxWidth: "520px" }}>

				{/* Toggle row */}
				{[
					{ label: "Email Notifications", desc: "Send alerts to admins for critical events", val: emailNotifs, set: setEmailNotifs },
					{ label: "Maintenance Mode", desc: "Temporarily disable user-facing pages", val: maint, set: setMaint },
				].map((item) => (
					<div key={item.label} style={{
						display: "flex", justifyContent: "space-between", alignItems: "center",
						background: "rgba(79, 70, 229, 0.05)", border: "1px solid rgba(79, 70, 229, 0.15)",
						borderRadius: "10px", padding: "1rem 1.25rem",
					}}>
						<div>
							<div style={{ fontWeight: 600 }}>{item.label}</div>
							<div style={{ fontSize: "0.8rem", opacity: 0.6 }}>{item.desc}</div>
						</div>
						<button
							onClick={() => item.set(v => !v)}
							style={{
								width: "48px", height: "26px", borderRadius: "999px", border: "none",
								background: item.val ? "var(--color-primary)" : "#cbd5e1",
								cursor: "pointer", position: "relative", transition: "background 0.25s",
							}}
						>
							<span style={{
								position: "absolute", top: "3px",
								left: item.val ? "24px" : "3px",
								width: "20px", height: "20px", borderRadius: "50%",
								background: "#fff", transition: "left 0.25s",
							}} />
						</button>
					</div>
				))}

				{/* Action buttons */}
				<div style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem", justifyContent: "center" }}>
					<button className="btn btn-primary" onClick={handleSave}>
						{saved ? "✅ Saved!" : "Save Changes"}
					</button>
					<button className="btn btn-outline">Reset Defaults</button>
				</div>

				{/* Danger zone */}
				<div style={{
					marginTop: "1rem",
					padding: "1rem 1.25rem",
					background: "rgba(220, 38, 38, 0.05)",
					border: "1px solid rgba(220, 38, 38, 0.2)",
					borderRadius: "10px",
				}}>
					<div style={{ fontWeight: 600, color: "#dc2626", marginBottom: "0.5rem" }}>⚠️ Danger Zone</div>
					<p style={{ fontSize: "0.85rem", opacity: 0.7, margin: "0 0 0.75rem" }}>
						These actions are irreversible. Proceed with caution.
					</p>
					<button className="btn" style={{ background: "#dc2626", color: "#fff", border: "none" }}>
						Clear All Application Data
					</button>
				</div>
			</div>
		</div>
	);
}
