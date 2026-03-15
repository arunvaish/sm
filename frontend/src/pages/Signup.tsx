import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/auth.css';

export default function Signup() {
  const navigate = useNavigate();
  const { signup, isLoading } = useAuth();
  const [form, setForm] = useState({ username: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await signup(form);
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Signup failed');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-left"><h1>Create Account</h1><p>Staff users can sign up and access the workflow dashboard.</p></div>
        <div className="auth-right">
          <h2>Signup</h2>
          <form onSubmit={handleSubmit} className="auth-form">
            <input value={form.username} onChange={(e) => setForm((p) => ({ ...p, username: e.target.value }))} placeholder="Username" required />
            <input type="email" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} placeholder="Email" required />
            <input type="password" value={form.password} onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))} placeholder="Password" required />
            <input type="password" value={form.confirmPassword} onChange={(e) => setForm((p) => ({ ...p, confirmPassword: e.target.value }))} placeholder="Confirm Password" required />
            {error && <div className="error-message">{error}</div>}
            <button type="submit" className="auth-button" disabled={isLoading}>{isLoading ? 'Please wait...' : 'Create Account'}</button>
          </form>
          <div className="auth-footer">Already registered? <Link to="/login">Login</Link></div>
        </div>
      </div>
    </div>
  );
}
