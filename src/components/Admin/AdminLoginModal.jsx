// src/components/Admin/AdminLoginModal.jsx - UPDATED
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './AdminLoginModal.css';
import { FaTimes, FaEnvelope, FaLock } from 'react-icons/fa';

export default function AdminLoginModal({ isOpen, onClose }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const navigate = useNavigate();
  
  // Use AuthContext
  const { login, resetPassword } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');
    setLoading(true);

    try {
      const result = await login(email, password);
      
      if (result.success) {
        setSuccessMessage('✅ Login successful! Redirecting...');
        
        // Close modal and navigate to admin dashboard
        setTimeout(() => {
          onClose();
          navigate('/admin/dashboard');
        }, 1000);
      } else {
        setError(result.error || 'Login failed.');
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!email) {
      setError('Please enter your email address');
      return;
    }

    setLoading(true);
    setError('');
    setSuccessMessage('');
    
    try {
      const result = await resetPassword(email);
      if (result.success) {
        setSuccessMessage('✅ Password reset email sent! Check your inbox.');
        setTimeout(() => {
          setShowForgotPassword(false);
          setSuccessMessage('');
        }, 3000);
      } else {
        setError(result.error || 'Failed to send reset email.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="sdc-adml-modal-overlay">
      <div className="sdc-adml-modal-container">
        <div className="sdc-adml-modal-header">
          <h2 className="sdc-adml-modal-title">
            {showForgotPassword ? 'Reset Password' : 'Admin Login'}
          </h2>
          <button 
            className="sdc-adml-modal-close"
            onClick={onClose}
            aria-label="Close"
          >
            <FaTimes />
          </button>
        </div>

        <div className="sdc-adml-modal-body">
          {/* Error Message */}
          {error && (
            <div className="sdc-adml-alert error">
              {error}
            </div>
          )}
          
          {/* Success Message */}
          {successMessage && (
            <div className="sdc-adml-alert success">
              {successMessage}
            </div>
          )}

          {showForgotPassword ? (
            <form onSubmit={handleResetPassword} className="sdc-adml-forgot-form">
              <p className="sdc-adml-forgot-text">
                Enter your admin email address and we'll send you a link to reset your password.
              </p>
              
              <div className="sdc-adml-input-group">
                <FaEnvelope className="sdc-adml-input-icon" />
                <input
                  type="email"
                  className="sdc-adml-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your admin email"
                  required
                  disabled={loading}
                />
              </div>

              <div className="sdc-adml-modal-actions">
                <button 
                  type="submit" 
                  className="sdc-adml-btn-primary"
                  disabled={loading}
                >
                  {loading ? 'Sending...' : 'Send Reset Link'}
                </button>
                
                <button 
                  type="button" 
                  className="sdc-adml-btn-secondary"
                  onClick={() => {
                    setShowForgotPassword(false);
                    setError('');
                    setSuccessMessage('');
                  }}
                  disabled={loading}
                >
                  Back to Login
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="sdc-adml-login-form">
              <div className="sdc-adml-input-group">
                <FaEnvelope className="sdc-adml-input-icon" />
                <input
                  type="email"
                  className="sdc-adml-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Admin Email Address"
                  required
                  disabled={loading}
                />
              </div>

              <div className="sdc-adml-input-group">
                <FaLock className="sdc-adml-input-icon" />
                <input
                  type="password"
                  className="sdc-adml-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  required
                  minLength="6"
                  disabled={loading}
                />
              </div>

              <button 
                type="submit" 
                className="sdc-adml-btn-primary"
                disabled={loading}
              >
                {loading ? 'Signing In...' : 'Sign In'}
              </button>

              <div className="sdc-adml-form-footer">
                <button 
                  type="button" 
                  className="sdc-adml-link-btn"
                  onClick={() => setShowForgotPassword(true)}
                  disabled={loading}
                >
                  Forgot Password?
                </button>
              </div>
            </form>
          )}

          <div className="sdc-adml-modal-note">
            <p>⚠️ Access restricted to authorized administrators only.</p>
            <p><small>Use your registered admin email and password.</small></p>
          </div>
        </div>
      </div>
    </div>
  );
}