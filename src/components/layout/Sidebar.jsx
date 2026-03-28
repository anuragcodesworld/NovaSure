import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
	return (
		<aside className="app-sidebar">
			<ul>
				<li>
					<Link to="/">Home</Link>
				</li>
				<li>
					<Link to="/user">User Dashboard</Link>
				</li>
				<li>
					<Link to="/user/status">System Status</Link>
				</li>
				<li>
					<Link to="/user/performance">Performance</Link>
				</li>
				<li>
					<Link to="/admin">Admin</Link>
				</li>
				<li>
					<Link to="/admin/logs">Logs</Link>
				</li>
				<li>
					<Link to="/admin/settings">Settings</Link>
				</li>
			</ul>
		</aside>
	);
}
