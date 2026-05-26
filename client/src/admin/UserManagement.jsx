import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { 
  Users, 
  UserMinus, 
  Shield, 
  ShieldAlert, 
  Mail, 
  Calendar,
  Sparkles,
  UserPlus,
  X
} from 'lucide-react';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const activeUser = JSON.parse(localStorage.getItem('user') || '{}');

  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user'
  });
  const [formError, setFormError] = useState('');
  const [submitLoading, setSubmitLoading] = useState(false);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/user/all');
      setUsers(res.data);
    } catch (err) {
      console.error("Failed to load user directory:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const openAddModal = () => {
    setForm({
      name: '',
      email: '',
      password: '',
      role: 'user'
    });
    setFormError('');
    setIsModalOpen(true);
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setFormError('');
    setSubmitLoading(true);

    try {
      const res = await api.post('/user/create', form);
      alert(res.data.message || "User created successfully!");
      setIsModalOpen(false);
      fetchUsers();
    } catch (err) {
      console.error("Failed to create user:", err);
      setFormError(err.response?.data?.message || "Failed to create user account.");
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleToggleRole = async (user) => {
    if (user._id === activeUser._id) {
      alert("You cannot revoke your own admin rights to prevent system lockouts!");
      return;
    }

    if (window.confirm(`Change the system access role for "${user.name}" to ${user.role === 'admin' ? 'User' : 'Admin'}?`)) {
      try {
        const res = await api.put(`/user/role/${user._id}`);
        alert(res.data.message || "User role updated successfully!");
        fetchUsers();
      } catch (err) {
        console.error("Failed to toggle role:", err);
        alert(err.response?.data?.message || "Failed to update role.");
      }
    }
  };

  const handleDeleteUser = async (user) => {
    if (user._id === activeUser._id) {
      alert("You cannot delete your own admin account while active!");
      return;
    }

    if (window.confirm(`Are you absolutely sure you want to permanently delete user "${user.name}"? This action cannot be undone.`)) {
      try {
        const res = await api.delete(`/user/${user._id}`);
        alert(res.data.message || "User deleted successfully!");
        fetchUsers();
      } catch (err) {
        console.error("Failed to delete user:", err);
        alert(err.response?.data?.message || "Failed to delete user.");
      }
    }
  };

  return (
    <div className="animate-fade-in">
      
      
      <div className="panel-header">
        <div>
          <h1 className="panel-title">User Directory</h1>
          <p className="panel-subtitle">
            Monitor system accounts, adjust security authorization roles, and create new user profiles.
          </p>
        </div>

        <button onClick={openAddModal} className="btn btn-primary">
          <UserPlus size={16} />
          <span>Add New User</span>
        </button>
      </div>

      
      <div className="overview-card">
        <div className="overview-icon-box">
          <Sparkles size={18} />
        </div>
        <div>
          <h4 className="overview-title">Directory Overview</h4>
          <p className="overview-desc">
            Total registered database accounts: <strong>{users.length}</strong>. You are currently logged in as <strong>{activeUser.name}</strong> (Admin).
          </p>
        </div>
      </div>

      
      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-secondary)' }}>
          <p>Compiling account records...</p>
        </div>
      ) : users.length === 0 ? (
        <div className="info-card" style={{ textAlign: 'center', padding: '40px 20px' }}>
          <Users size={36} color="var(--text-muted)" style={{ margin: "0 auto 12px auto" }} />
          <h3 style={{ fontSize: '16px', fontWeight: '600' }}>No Users Registered</h3>
          <p style={{ color: 'var(--text-secondary)', marginTop: '6px', fontSize: '13px' }}>
            There are no users registered in the database yet.
          </p>
        </div>
      ) : (
        <div className="premium-table-wrapper">
          <table className="premium-table">
            <thead>
              <tr>
                <th>Account</th>
                <th>Name</th>
                <th>Email Address</th>
                <th>Access Level</th>
                <th>Registration Date</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} style={{ opacity: u._id === activeUser._id ? 0.85 : 1 }}>
                  
                  
                  <td style={{ width: '80px' }}>
                    <div className="avatar-circle" style={{ 
                      color: u.role === 'admin' ? '#a5b4fc' : '#6ee7b7',
                      background: u.role === 'admin' 
                        ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(99, 102, 241, 0.2))'
                        : 'linear-gradient(135deg, rgba(16, 185, 129, 0.05), rgba(16, 185, 129, 0.1))',
                    }}>
                      {u.name ? u.name.charAt(0).toUpperCase() : '?'}
                    </div>
                  </td>

                  
                  <td style={{ fontWeight: '600', color: '#fff' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      {u.name}
                      {u._id === activeUser._id && (
                        <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '400' }}>
                          (You)
                        </span>
                      )}
                    </span>
                  </td>

                  
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Mail size={12} color="var(--text-muted)" />
                      <span>{u.email}</span>
                    </div>
                  </td>

                  
                  <td>
                    <span className={`badge ${u.role === 'admin' ? 'badge-admin' : 'badge-user'}`}>
                      {u.role === 'admin' ? 'Admin' : 'User'}
                    </span>
                  </td>

                  
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Calendar size={12} color="var(--text-muted)" />
                      <span>{u.createdAt ? new Date(u.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : 'Direct Add'}</span>
                    </div>
                  </td>

                  
                  <td style={{ textAlign: 'right' }}>
                    <div className="action-group">
                      <button 
                        onClick={() => handleToggleRole(u)} 
                        className="btn btn-secondary action-btn" 
                        disabled={u._id === activeUser._id}
                        title={u.role === 'admin' ? 'Revoke Admin' : 'Make Admin'}
                      >
                        {u.role === 'admin' ? <ShieldAlert size={13} /> : <Shield size={13} />}
                      </button>
                      <button 
                        onClick={() => handleDeleteUser(u)} 
                        className="btn btn-danger action-btn" 
                        disabled={u._id === activeUser._id}
                        title="Delete User"
                      >
                        <UserMinus size={13} />
                      </button>
                    </div>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content animate-fade-in">
            
            <div className="modal-header">
              <h2>
                <UserPlus size={16} color="var(--primary)" />
                <span>Create New User Account</span>
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="modal-close-btn">
                <X size={18} />
              </button>
            </div>

            
            {formError && (
              <div className="auth-alert" style={{ marginBottom: '16px' }}>
                <span>{formError}</span>
              </div>
            )}

            
            <form onSubmit={handleCreateUser}>
              <div className="form-group">
                <label>Full Name *</label>
                <input 
                  type="text" 
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Rahul Kumar"
                  required
                  className="input-field"
                />
              </div>

              <div className="form-group">
                <label>Email Address *</label>
                <input 
                  type="email" 
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="e.g. rahul@example.com"
                  required
                  className="input-field"
                />
              </div>

              <div className="form-group">
                <label>Password *</label>
                <input 
                  type="text" 
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Set initial password"
                  required
                  className="input-field"
                />
              </div>

              <div className="form-group">
                <label>Access Role Level</label>
                <select 
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                  className="input-field"
                  style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}
                >
                  <option value="user">User (Standard Access)</option>
                  <option value="admin">Admin (Full System Controls)</option>
                </select>
              </div>

              
              <div className="modal-actions">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)} 
                  className="btn btn-secondary"
                  disabled={submitLoading}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={submitLoading}
                >
                  {submitLoading ? 'Creating...' : 'Create User'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default UserManagement;
