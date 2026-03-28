import React, { useState } from "react";
import { useAuth } from '../context/AuthContext';

export default function Login() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState('');
	const { login } = useAuth();

	function handleSubmit(e) {
		e.preventDefault();
		setError('');
		try {
			const raw = localStorage.getItem('users');
			const users = raw ? JSON.parse(raw) : [];
			const found = users.find(u => u.email === email);
			if (!found) {
				setError('No account found with this email. Please sign up.');
				return;
			}
			if (found.password !== password) {
				setError('Invalid credentials.');
				return;
			}
			login({ name: found.name || email.split('@')[0], email, role: found.role || 'user' });
		} catch (err) {
			setError('Login failed. Try again.');
		}
	}

	return (
		<div className="auth-page">
			<div className="auth-card">
				<h2>Sign in to your account</h2>
				{error && <div style={{color:'crimson', marginBottom:8}}>{error}</div>}
				<form onSubmit={handleSubmit} className="auth-form stacked">
					<label>
						Email
						<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
					</label>

					<label>
						Password
						<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
					</label>

					<label className="remember">
						<input type="checkbox" /> Remember me
					</label>

					<div style={{display:'flex',justifyContent:'center'}}>
						<button className="btn btn-primary" type="submit">Sign In</button>
					</div>
				</form>
			</div>
		</div>
	);
}
