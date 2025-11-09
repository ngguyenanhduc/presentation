import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

export default function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="nav-logo">IELTS Center</Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/admin">Admin</Link>
        </div>
      </div>

      <div className="navbar-right">
        {user ? (
          <>
            <span className="nav-user">Xin chào, <b>{user.name}</b></span>
            <button className="btn-logout" onClick={onLogout}>Đăng xuất</button>
          </>
        ) : (
          <Link to="/login" className="btn-login">Đăng nhập</Link>
        )}
      </div>
    </nav>
  );
}

