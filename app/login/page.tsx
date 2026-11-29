'use client';

import { useEffect, useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Check if already logged in
    const loggedIn = localStorage.getItem('temple_admin_logged_in');
    if (loggedIn === 'true') {
      window.location.href = '/admin';
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Email and password are required.');
      return;
    }

    setLoading(true);
    // Simple demo authentication - accepts any credentials for demonstration
    // In production, connect to Firebase Auth or your preferred auth provider
    await new Promise(resolve => setTimeout(resolve, 800));

    if (email.includes('@') && password.length >= 6) {
      localStorage.setItem('temple_admin_logged_in', 'true');
      localStorage.setItem('temple_admin_email', email);
      window.location.href = '/admin';
    } else {
      setError('Login failed — check your email and password.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ cursor: 'auto' }}>
      <div className="login-box glass w-full max-w-[360px] p-[36px] p-[32px]">
        <h1 className="mono text-[1.3rem] mb-[6px]">admin // login</h1>
        <p className="text-text-faint text-[0.86rem] mb-[24px]">Sign in to manage temple content.</p>
        <form onSubmit={handleSubmit} className="space-y-[16px]">
          <div className="field">
            <label className="block text-[0.8rem] text-text-dim mb-[6px] font-mono">Email</label>
            <input
              type="email"
              id="email"
              required
              autoComplete="username"
              className="w-full px-[14px] py-[11px] rounded-[8px] bg-field-bg border border-panel-border-strong text-text font-inherit text-[0.94rem] outline-none focus:border-saffron"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="field">
            <label className="block text-[0.8rem] text-text-dim mb-[6px] font-mono">Password</label>
            <input
              type="password"
              id="password"
              required
              autoComplete="current-password"
              className="w-full px-[14px] py-[11px] rounded-[8px] bg-field-bg border border-panel-border-strong text-text font-inherit text-[0.94rem] outline-none focus:border-saffron"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="btn primary w-full mt-[8px]"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
          {error && <div id="err" className="text-danger text-[0.82rem] mt-[10px]">{error}</div>}
        </form>
      </div>
    </div>
  );
}