import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI, getApiErrorMessage, READ_ONLY_BLOCK_MESSAGE } from '../services/api';
import { useReadOnlyMode } from '../context/ReadOnlyModeContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { isReadOnlyMode } = useReadOnlyMode();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (isReadOnlyMode) {
      setError(READ_ONLY_BLOCK_MESSAGE);
      return;
    }

    setLoading(true);

    try {
      // Ensure fresh login is not contaminated by any previous session.
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('syncCodeLastRoomId');
      sessionStorage.clear();

      const response = await authAPI.login(email, password);
      localStorage.setItem('token', response.data.token);
      const profileResponse = await authAPI.getProfile();
      const profile = profileResponse?.data || {};
      const normalizedUser = {
        ...profile,
        id: profile.id || profile._id,
        _id: profile._id || profile.id,
      };
      localStorage.setItem('user', JSON.stringify(normalizedUser));
      await new Promise((resolve) => setTimeout(resolve, 300));
      navigate('/editor');
    } catch (err) {
      setError(getApiErrorMessage(err, 'Login failed. Please try again.'));
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="premium-login-wrapper">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');

        .premium-login-wrapper {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Outfit', sans-serif;
          background-color: #0B0F19;
          background-image: 
            radial-gradient(circle at 15% 50%, rgba(79, 70, 229, 0.15), transparent 25%),
            radial-gradient(circle at 85% 30%, rgba(168, 85, 247, 0.15), transparent 25%);
          padding: 20px;
          position: relative;
          overflow: hidden;
        }

        /* Abstract Background Orbs */
        .premium-login-wrapper::before,
        .premium-login-wrapper::after {
          content: '';
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          z-index: 0;
          animation: float 10s infinite alternate ease-in-out;
        }

        .premium-login-wrapper::before {
          width: 400px;
          height: 400px;
          background: rgba(99, 102, 241, 0.15);
          top: -100px;
          left: -100px;
        }

        .premium-login-wrapper::after {
          width: 300px;
          height: 300px;
          background: rgba(236, 72, 153, 0.15);
          bottom: -50px;
          right: -50px;
          animation-delay: -5s;
        }

        @keyframes float {
          0% { transform: translateY(0px) scale(1); }
          100% { transform: translateY(30px) scale(1.05); }
        }

        .premium-login-card {
          position: relative;
          z-index: 1;
          background: rgba(17, 24, 39, 0.6);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-top: 1px solid rgba(255, 255, 255, 0.15);
          border-left: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 28px;
          padding: 48px;
          width: 100%;
          max-width: 440px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5), inset 0 0 0 1px rgba(255, 255, 255, 0.05);
          animation: slideUpFade 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          color: #fff;
          box-sizing: border-box;
        }

        @keyframes slideUpFade {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .premium-login-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .premium-login-header h1 {
          font-size: 2.75rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          background: linear-gradient(180deg, #ffffff 0%, #d8b4fe 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin: 0 0 12px 0;
          line-height: 1.1;
          filter: drop-shadow(0 4px 15px rgba(168, 85, 247, 0.3));
        }

        .premium-login-header h2 {
          font-size: 1.05rem;
          color: #9ca3af;
          font-weight: 400;
          margin: 0;
          letter-spacing: 0.01em;
        }

        .premium-error-message {
          background: rgba(239, 68, 68, 0.1);
          border-left: 4px solid #ef4444;
          color: #fca5a5;
          padding: 14px 16px;
          border-radius: 8px;
          font-size: 0.9rem;
          margin-bottom: 28px;
          display: flex;
          align-items: center;
          gap: 10px;
          animation: popIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes popIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }

        .premium-form-group {
          margin-bottom: 24px;
          position: relative;
        }

        .premium-form-group label {
          display: block;
          font-size: 0.9rem;
          font-weight: 500;
          color: #d1d5db;
          margin-bottom: 10px;
          transition: color 0.3s;
        }

        .premium-form-group:focus-within label {
          color: #a78bfa;
        }

        .premium-form-group input {
          width: 100%;
          background: rgba(15, 23, 42, 0.4);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 14px;
          padding: 16px;
          color: #f8fafc;
          font-size: 1rem;
          font-family: 'Outfit', sans-serif;
          transition: all 0.3s ease;
          box-sizing: border-box;
          box-shadow: inset 0 2px 4px rgba(0,0,0,0.2);
        }

        .premium-form-group input:focus {
          outline: none;
          background: rgba(30, 41, 59, 0.6);
          border-color: #8b5cf6;
          box-shadow: inset 0 2px 4px rgba(0,0,0,0.1), 0 0 0 4px rgba(139, 92, 246, 0.15);
        }

        .premium-form-group input::placeholder {
          color: #4b5563;
        }

        .premium-form-group input:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .premium-btn-submit {
          width: 100%;
          background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
          color: white;
          border: none;
          border-radius: 14px;
          padding: 16px;
          font-size: 1.05rem;
          font-family: 'Outfit', sans-serif;
          font-weight: 600;
          letter-spacing: 0.02em;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          margin-top: 16px;
          box-shadow: 0 10px 20px -10px rgba(139, 92, 246, 0.5);
          position: relative;
          overflow: hidden;
        }

        .premium-btn-submit::after {
          content: '';
          position: absolute;
          top: 0; left: -100%; width: 50%; height: 100%;
          background: linear-gradient(to right, transparent, rgba(255,255,255,0.2), transparent);
          transform: skewX(-20deg);
          transition: 0.5s;
        }

        .premium-btn-submit:hover:not(:disabled)::after {
          left: 150%;
        }

        .premium-btn-submit:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 15px 25px -10px rgba(139, 92, 246, 0.6);
        }

        .premium-btn-submit:active:not(:disabled) {
          transform: translateY(1px);
        }

        .premium-btn-submit:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          filter: grayscale(0.5);
        }

        .premium-form-footer {
          text-align: center;
          margin-top: 32px;
          font-size: 0.95rem;
          color: #9ca3af;
        }

        .premium-form-footer a {
          color: #c4b5fd;
          text-decoration: none;
          font-weight: 500;
          padding-left: 6px;
          transition: color 0.2s ease;
        }

        .premium-form-footer a:hover {
          color: #f3f4f6;
          text-shadow: 0 0 10px rgba(196, 181, 253, 0.5);
        }
      `}</style>
      
      <div className="premium-login-card">
        <div className="premium-login-header">
          <h1>Sync Code</h1>
          <h2>Sign in to your workspace</h2>
        </div>

        {error && (
          <div className="premium-error-message">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="premium-form-group">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading || isReadOnlyMode}
            />
          </div>

          <div className="premium-form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading || isReadOnlyMode}
            />
          </div>

          <button type="submit" className="premium-btn-submit" disabled={loading || isReadOnlyMode}>
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        <div className="premium-form-footer">
          Don't have an account? 
          <Link to="/register">Create one</Link>
        </div>
      </div>
    </div>
  );
}
