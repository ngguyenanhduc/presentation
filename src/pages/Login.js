import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ setUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const existingUser = users.find(u => u.username === username && u.password === password);
    if (existingUser) {
      localStorage.setItem("user", JSON.stringify(username)); // lưu user đồng bộ với storage.js
      setUser(username);
      navigate("/");
    } else {
      setMessage("Sai tài khoản hoặc mật khẩu!");
    }
  };

  const handleRegister = () => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find(u => u.username === username)) {
      setMessage("Tên tài khoản đã tồn tại!");
      return;
    }
    users.push({ username, password });
    localStorage.setItem("users", JSON.stringify(users));
    setMessage("Tạo tài khoản thành công! Hãy đăng nhập.");
    setIsRegister(false);
  };

  return (
    <div className="login-container">
      <h2>{isRegister ? "Tạo tài khoản mới" : "Đăng nhập"}</h2>
      <input
        type="text"
        placeholder="Tên tài khoản"
        value={username}
        onChange={e => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Mật khẩu"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      {isRegister ? (
        <button onClick={handleRegister}>Đăng ký</button>
      ) : (
        <button onClick={handleLogin}>Đăng nhập</button>
      )}
      <p
        style={{ color: "blue", cursor: "pointer", marginTop: 10 }}
        onClick={() => setIsRegister(!isRegister)}
      >
        {isRegister ? "Quay lại đăng nhập" : "Tạo tài khoản mới"}
      </p>
      {message && <p style={{ color: "green" }}>{message}</p>}
    </div>
  );
}


