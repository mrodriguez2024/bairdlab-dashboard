import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', { username, password });
      login(res.data);
      navigate('/');
    } catch (err) {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="auth-layout">
      <div className="auth-panel">
        <div className="auth-copy">
          <span className="eyebrow">3i BAIRD Lab</span>
          <h1>Operational Hub</h1>
          <p>Phase 1 implementation for secure internal tracking of readiness, tracks, and AI model workflows.</p>
          <div className="auth-credentials">
            <div className="auth-credential small">
              <strong>Admin:</strong>
              {' '}
              admin / BairdAdmin!2026
            </div>
            <div className="auth-credential small">
              <strong>Dev:</strong>
              {' '}
              dev / BairdDev!2026
            </div>
          </div>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          {error && <div className="error-banner is-visible">{error}</div>}
          <div className="label-stack">
            <span>Username</span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. admin"
              required
            />
          </div>
          <div className="label-stack">
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
