import React, { useState } from "react";
import api from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import { UserPlus, User, Mail, Lock, ShieldAlert } from "lucide-react";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await api.post('/user/register', form);
      alert(res.data.message || "Registration Successful!");
      navigate('/login');
    } catch (err) {
      console.error('Failed to register:', err);
      setError(err.response?.data?.message || "Registration Failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper animate-fade-in">
      <div className="auth-card">
        
        <div className="auth-header">
          <div className="auth-logo-box register-theme">
            <UserPlus size={20} color="#10b981" />
          </div>
          <h2 className="auth-title">Create Account</h2>
          <p className="auth-subtitle">Get started with your new profile</p>
        </div>

        {error && (
          <div className="auth-alert">
            <ShieldAlert size={16} className="auth-alert-icon" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <div className="auth-icon-wrapper">
              <User size={16} color="var(--text-muted)" className="auth-input-icon" />
              <input
                type="text"
                placeholder="Rahul Kumar"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="input-field auth-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <div className="auth-icon-wrapper">
              <Mail size={16} color="var(--text-muted)" className="auth-input-icon" />
              <input
                type="email"
                placeholder="rahul@example.com"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="input-field auth-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="auth-icon-wrapper">
              <Lock size={16} color="var(--text-muted)" className="auth-input-icon" />
              <input
                type="password"
                placeholder="Choose a strong password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                className="input-field auth-input"
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="btn btn-success auth-btn" 
            disabled={loading}
          >
            {loading ? "Creating..." : "Sign Up"}
          </button>
        </form>

        <div className="auth-footer">
          <span>Already have an account? </span>
          <Link to="/login">Sign In</Link>
        </div>

      </div>
    </div>
  );
};

export default Register;