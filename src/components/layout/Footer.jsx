import React from "react";

export default function Footer() {
	const year = new Date().getFullYear();
	return (
		<footer className="app-footer">
			<div>© {year} FEDproj — Built with Vite + React</div>
			<div className="footer-links">
				<a href="/terms">Terms</a>
				<a href="/privacy">Privacy</a>
			</div>
		</footer>
	);
}
