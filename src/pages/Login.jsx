import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = login(email, password);
    
    if (result.success) {
      // Redirect based on role
      switch (result.user.role) {
        case 'admin':
          navigate('/admin');
          break;
        case 'professional':
          navigate('/professional');
          break;
        case 'support':
          navigate('/support');
          break;
        default:
          navigate('/');
      }
    } else {
      setError(result.message);
    }
    setLoading(false);
  };

  const handleQuickLogin = (role) => {
    const credentials = {
      admin: { email: 'admin@servicehub.com', password: 'admin123' },
      professional: { email: 'john@pro.com', password: 'pro123' },
      support: { email: 'support@servicehub.com', password: 'support123' },
      user: { email: 'user@email.com', password: 'user123' },
    };
    
    setEmail(credentials[role].email);
    setPassword(credentials[role].password);
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h1>Welcome Back</h1>
          <p>Sign in to Service Hub</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {error && <div className="error-message">{error}</div>}
          
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="login-footer">
          <p>Don't have an account? <Link to="/register">Register</Link></p>
        </div>

        <div className="quick-login">
          <h4>Quick Login (Demo)</h4>
          <div className="quick-login-buttons">
            <button onClick={() => handleQuickLogin('admin')} className="btn-admin">
              Admin
            </button>
            <button onClick={() => handleQuickLogin('professional')} className="btn-pro">
              Professional
            </button>
            <button onClick={() => handleQuickLogin('support')} className="btn-support">
              Support
            </button>
            <button onClick={() => handleQuickLogin('user')} className="btn-user">
              User
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
