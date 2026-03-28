import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from '../../context/AuthContext';

export default function Header() {
	const { user, logout } = useAuth();
	const role = user?.role || 'guest';

	return (
		<header className="app-header">
			<div className="brand">
				<h1>NovaSure</h1>
				<p className="tagline">Smart Finance, Simplified</p>
			</div>

			<nav className="main-nav">
				<Link to="/">Home</Link>
				<Link to="/policies">Browse Policies</Link>

				{role === 'admin' && (
					<>
						<Link to="/admin/dashboard">Admin Dashboard</Link>
						<Link to="/admin/manage-products">Manage Products</Link>
					</>
				)}
			</nav>

			<div className="header-actions">
				<div className="auth-buttons">
					{!user ? (
						<>
							<Link to="/login">
								<button className="btn btn-outline">Login</button>
							</Link>
							<Link to="/signup">
								<button className="btn btn-primary">Sign Up</button>
							</Link>
						</>
					) : (
						<>
							<span className="user-badge">{user.name} ({user.role})</span>
							<button className="btn btn-ghost" onClick={logout}>Logout</button>
						</>
					)}
				</div>
			</div>
		</header>
	);
}
