import React from "react";
import { Link } from "react-router-dom";

export default function Homepage() {
	return (
		<main className="homepage">
			<section className="hero">
				<h2>Smart Finance, Simplified</h2>
				<p>
					NovaSure is your all-in-one portal for exploring insurance plans and
					mutual fund schemes — compare, apply, and track everything in one
					place.
				</p>
				<div style={{ marginTop: "2rem", display: "flex", gap: "1rem", justifyContent: "center" }}>
					<Link to="/policies" className="btn btn-primary" style={{ textDecoration: "none", padding: "0.75rem 1.75rem", borderRadius: "10px" }}>
						Browse Plans
					</Link>
					<Link to="/signup" className="btn btn-outline" style={{ textDecoration: "none", padding: "0.75rem 1.75rem", borderRadius: "10px" }}>
						Get Started
					</Link>
				</div>
			</section>

			<section className="features">
				<h3>Why NovaSure?</h3>
				<ul>
					<li>
						<div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>🛡️</div>
						<strong>Insurance Plans</strong>
						<br />
						<span style={{ fontSize: "0.95rem", opacity: 0.75 }}>
							Explore life, health, and endowment plans curated to protect what matters most.
						</span>
					</li>
					<li>
						<div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>📈</div>
						<strong>Mutual Funds</strong>
						<br />
						<span style={{ fontSize: "0.95rem", opacity: 0.75 }}>
							Grow your wealth with equity-oriented and balanced funds managed by experts.
						</span>
					</li>
					<li>
						<div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>⚡</div>
						<strong>Instant Applications</strong>
						<br />
						<span style={{ fontSize: "0.95rem", opacity: 0.75 }}>
							Apply for any scheme in minutes — no paperwork, no hassle.
						</span>
					</li>
				</ul>
			</section>
		</main>
	);
}
