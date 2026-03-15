import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/auth.css';

export default function Login() {
  const navigate = useNavigate();
  const { login, isLoading } = useAuth();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('Password123!');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await login({ username, password });
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-left">
          <h1>Stock Management</h1>
          <p>Production-style UI matching your reference screens.</p>
        </div>
        <div className="auth-right">
          <h2>Login</h2>
          <form onSubmit={handleSubmit} className="auth-form">
            <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" required />
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
            {error && <div className="error-message">{error}</div>}
            <button type="submit" className="auth-button" disabled={isLoading}>{isLoading ? 'Please wait...' : 'Login'}</button>
          </form>
          <div className="auth-footer">New user? <Link to="/signup">Create account</Link></div>
        </div>
      </div>
    </div>
  );
}
