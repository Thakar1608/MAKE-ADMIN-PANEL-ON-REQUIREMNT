import React, { useState } from "react";
import api from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import { LogIn, Mail, Lock, ShieldAlert } from "lucide-react";

const Login = () => {
  const [form, setForm] = useState({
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
      const res = await api.post('/user/login', form);
      const { token, ...userData } = res.data.user;
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));

      if (userData.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (err) {
      console.error('Failed to login:', err);
      setError(err.response?.data?.message || "Invalid credentials or Server Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper animate-fade-in">
      <div className="auth-card">
        
        <div className="auth-header">
          <div className="auth-logo-box login-theme">
            <LogIn size={20} color="#6366f1" />
          </div>
          <h2 className="auth-title">Welcome Back</h2>
          <p className="auth-subtitle">Sign in to access your admin account</p>
        </div>

        {error && (
          <div className="auth-alert">
            <ShieldAlert size={16} className="auth-alert-icon" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <div className="auth-icon-wrapper">
              <Mail size={16} color="var(--text-muted)" className="auth-input-icon" />
              <input
                type="email"
                placeholder="you@example.com"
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
                placeholder="••••••••"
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
            className="btn btn-primary auth-btn" 
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="auth-footer">
          <span>Don't have an account? </span>
          <Link to="/register">Sign Up</Link>
        </div>

      </div>
    </div>
  );
};

export default Login;
