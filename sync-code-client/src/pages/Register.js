import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI, getApiErrorMessage, READ_ONLY_BLOCK_MESSAGE } from '../services/api';
import { useReadOnlyMode } from '../context/ReadOnlyModeContext';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { isReadOnlyMode } = useReadOnlyMode();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (isReadOnlyMode) {
      setError(READ_ONLY_BLOCK_MESSAGE);
      return;
    }

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    // Validate password strength
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    setLoading(true);

    try {
      const response = await authAPI.register(
        formData.name,
        formData.email,
        formData.password
      );

      const backendMessage = response?.data?.message || 'Registration successful.';
      alert(backendMessage);
      navigate('/');
    } catch (err) {
      setError(getApiErrorMessage(err, 'Registration failed. Please try again.'));
      console.error('Registration error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="premium-register-wrapper">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');

        .premium-register-wrapper {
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
        .premium-register-wrapper::before,
        .premium-register-wrapper::after {
          content: '';
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          z-index: 0;
          animation: float 10s infinite alternate ease-in-out;
        }

        .premium-register-wrapper::before {
          width: 400px;
          height: 400px;
          background: rgba(99, 102, 241, 0.15);
          top: -100px;
          left: -100px;
        }

        .premium-register-wrapper::after {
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

        .premium-register-card {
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

        .premium-register-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .premium-register-header h1 {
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

        .premium-register-header h2 {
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
      
      <div className="premium-register-card">
        <div className="premium-register-header">
          <h1>Sync Code</h1>
          <h2>Create Account</h2>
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
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Your name"
              disabled={loading || isReadOnlyMode}
            />
          </div>

          <div className="premium-form-group">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="name@company.com"
              disabled={loading || isReadOnlyMode}
            />
          </div>

          <div className="premium-form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Enter password (min. 6 characters)"
              disabled={loading || isReadOnlyMode}
            />
          </div>

          <div className="premium-form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              placeholder="Confirm password"
              disabled={loading || isReadOnlyMode}
            />
          </div>

          <button type="submit" className="premium-btn-submit" disabled={loading || isReadOnlyMode}>
            {loading ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <div className="premium-form-footer">
          Already have an account? 
          <Link to="/">Login here</Link>
        </div>
      </div>
    </div>
  );
}

