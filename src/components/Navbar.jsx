import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="brand-logo">
          <span className="brand-icon">🔧</span>
          <span className="brand-text">Service Hub</span>
        </Link>
      </div>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/services">Services</Link>
        
        {user ? (
          <>
            {user.role === 'admin' && <Link to="/admin">Dashboard</Link>}
            {user.role === 'professional' && <Link to="/professional">Dashboard</Link>}
            {user.role === 'support' && <Link to="/support">Dashboard</Link>}
            {user.role === 'user' && (
              <>
                <Link to="/hire">Hire</Link>
                <Link to="/profile">Profile</Link>
              </>
            )}
            <span className="user-greeting">Hi, {user.name}</span>
            <button onClick={handleLogout} className="btn-logout">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="btn-register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
