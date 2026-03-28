import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';

export default function Signup() {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [role, setRole] = useState('user');
	const [error, setError] = useState('');
	const navigate = useNavigate();

	function handleSubmit(e) {
		e.preventDefault();
		setError('');
		try {
			const raw = localStorage.getItem('users');
			const users = raw ? JSON.parse(raw) : [];
			if (users.find(u => u.email === email)) {
				setError('An account with that email already exists. Please log in.');
				return;
			}
			const newUser = { name: name || email.split('@')[0], email, password, role };
			users.push(newUser);
			localStorage.setItem('users', JSON.stringify(users));
			// Do not auto-login. Redirect to login page.
			navigate('/login');
		} catch (err) {
			setError('Failed to create account. Try again.');
		}
	}

	return (
		<div className="auth-page">
			<div className="auth-card">
				<h2>Create an account</h2>
				{error && <div style={{color: 'crimson', marginBottom: 8}}>{error}</div>}
				<form onSubmit={handleSubmit} className="auth-form stacked">
					<label>
						Full name
						<input value={name} onChange={(e) => setName(e.target.value)} required />
					</label>

					<label>
						Email
						<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
					</label>

					<label>
						Password
						<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
					</label>

					<label>
						Role (choose your account type)
						<select value={role} onChange={e => setRole(e.target.value)}>
							<option value="user">User</option>
							<option value="admin">Admin</option>
						</select>
					</label>

					<div style={{display:'flex',justifyContent:'center'}}>
						<button className="btn btn-primary" type="submit">Sign Up</button>
					</div>
				</form>
			</div>
		</div>
	);
}
