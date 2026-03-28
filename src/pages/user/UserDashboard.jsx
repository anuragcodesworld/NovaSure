import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function UserDashboard() {
	const { user } = useAuth();
	const name = user?.name || "there";

	const quickLinks = [
		{ to: "/user/status", icon: "🟢", label: "System Status", desc: "Check live service health" },
		{ to: "/user/performance", icon: "📊", label: "Performance", desc: "View response times & metrics" },
		{ to: "/policies", icon: "📋", label: "Browse Plans", desc: "Explore available policies" },
	];

	return (
		<div className="user-dashboard">
			<h2>Welcome back, {name}!</h2>
			<p style={{ marginBottom: "2rem", opacity: 0.7 }}>
				Here's a quick overview of your NovaSure account and available tools.
			</p>

			<div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", justifyContent: "center", marginTop: "1rem" }}>
				{quickLinks.map((link) => (
					<Link
						key={link.to}
						to={link.to}
						style={{
							textDecoration: "none",
							background: "rgba(79, 70, 229, 0.06)",
							border: "1px solid rgba(79, 70, 229, 0.2)",
							borderRadius: "14px",
							padding: "1.5rem 2rem",
							minWidth: "180px",
							color: "inherit",
							transition: "all 0.2s ease",
						}}
						onMouseEnter={e => e.currentTarget.style.background = "rgba(79, 70, 229, 0.12)"}
						onMouseLeave={e => e.currentTarget.style.background = "rgba(79, 70, 229, 0.06)"}
					>
						<div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>{link.icon}</div>
						<strong style={{ display: "block", marginBottom: "0.25rem" }}>{link.label}</strong>
						<span style={{ fontSize: "0.85rem", opacity: 0.65 }}>{link.desc}</span>
					</Link>
				))}
			</div>

			<div style={{ marginTop: "2.5rem", padding: "1.25rem 2rem", background: "rgba(6, 182, 212, 0.06)", borderRadius: "12px", border: "1px solid rgba(6, 182, 212, 0.2)", maxWidth: "500px" }}>
				<strong>💡 Tip</strong>
				<p style={{ margin: "0.5rem 0 0", fontSize: "0.95rem", opacity: 0.75 }}>
					Browse our latest insurance plans and mutual fund schemes to find the best fit for your financial goals.
				</p>
			</div>
		</div>
	);
}
