import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Admin from "./pages/Admin";
import Login from "./pages/Login";
import CourseDetail from "./pages/CourseDetail";
import PaymentPage from "./pages/PaymentPage";
import "./App.css";

function App() {
  const [user, setUser] = useState(localStorage.getItem("loggedInUser"));

  useEffect(() => {
    const stored = localStorage.getItem("loggedInUser");
    if (stored) setUser(stored);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
  };

  return (
    <Router>
      <nav className="navbar">
        <div className="navbar-left">
          <div className="nav-logo">IELTS Center</div>
          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/admin">Admin</Link>
          </div>
        </div>
        <div className="navbar-right">
          {user ? (
            <>
              <span className="nav-user">Xin chào, <b>{user}</b></span>
              <button className="btn-logout" onClick={handleLogout}>Đăng xuất</button>
            </>
          ) : (
            <Link to="/login" className="btn-login">Đăng nhập</Link>
          )}
        </div>
      </nav>

      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home user={user} />} />
          <Route path="/about" element={<About />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/course/:id" element={<CourseDetail />} />
          <Route path="/payment/:id" element={<PaymentPage user={user} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
