import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./Signup.css";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match ❌");
      return;
    }

    try {
      setLoading(true);

      await axios.post("http://localhost:5000/api/users/signup", form)

      alert("Account Created Successfully 🎉");

      navigate("/login");

    } catch (error) {
      console.log(error);
      alert("Signup Failed ❌ (Check backend or API)");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-wrapper">
      <div className="signup-card">

        <h2>💰 Expense Tracker</h2>
        <p>Create your account</p>

        <form onSubmit={handleSignup}>

          <div className="row">
            <input name="firstName" placeholder="First Name" onChange={handleChange} />
            <input name="lastName" placeholder="Last Name" onChange={handleChange} />
          </div>

          <input name="email" placeholder="Email" onChange={handleChange} />
          <input name="phone" placeholder="Phone Number" onChange={handleChange} />

          <input type="password" name="password" placeholder="Password" onChange={handleChange} />

          <input type="password" name="confirmPassword" placeholder="Confirm Password" onChange={handleChange} />

          <button type="submit" disabled={loading}>
            {loading ? "Creating..." : "Create Account"}
          </button>

        </form>

        <p className="bottom-text">
          Already have account? <Link to="/login">Login</Link>
        </p>

      </div>
    </div>
  );
}