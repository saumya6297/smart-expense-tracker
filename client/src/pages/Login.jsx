import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/users/login",
        form
      );

      // ✔ success message
      alert("Login Successful 🚀");

      // ✔ save user
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // ✔ IMPORTANT: go to dashboard
      navigate("/dashboard");

    } catch (error) {
      console.log(error);
      alert("Invalid Credentials ❌");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">

        <h2>🔐 Login</h2>

        <form onSubmit={handleLogin}>

          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
          />

          <button type="submit">Login</button>

        </form>

        <p>
          Create new account? <Link to="/">Signup</Link>
        </p>

      </div>
    </div>
  );
}