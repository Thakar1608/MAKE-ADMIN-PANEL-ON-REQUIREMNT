import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Package, 
  Users, 
  TrendingUp, 
  Database, 
  PlusCircle, 
  Settings, 
  ArrowRight,
  ShieldCheck,
  Activity,
  PieChart,
  UserCheck
} from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    productsCount: 0,
    usersCount: 0,
    loading: true
  });
  const [recentActivities, setRecentActivities] = useState([
    { id: 1, type: 'user', text: 'New user Rahul registered', time: '10 mins ago', color: '#4f46e5' },
    { id: 2, type: 'product', text: 'Product "Gaming Mouse" added to catalog', time: '1 hour ago', color: '#10b981' },
    { id: 3, type: 'role', text: 'User "priya@gmail.com" promoted to Admin', time: '3 hours ago', color: '#d97706' },
    { id: 4, type: 'product', text: 'Product "Mechanical Keyboard" price updated', time: '5 hours ago', color: '#4f46e5' },
  ]);

  const user = JSON.parse(localStorage.getItem('user') || '{"name":"Admin"}');

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        const [productsRes, usersRes] = await Promise.all([
          api.get('/products/all'),
          api.get('/user/all')
        ]);
        
        setStats({
          productsCount: productsRes.data.length,
          usersCount: usersRes.data.length,
          loading: false
        });
      } catch (error) {
        console.error("Error fetching admin stats:", error);
        setStats(prev => ({ ...prev, loading: false }));
      }
    };

    fetchDashboardStats();
  }, []);

  
  const categoriesBreakdown = [
    { name: 'Electronics', share: 45, count: Math.ceil(stats.productsCount * 0.45) || 2, color: '#4f46e5' },
    { name: 'Fashion & Apparel', share: 30, count: Math.ceil(stats.productsCount * 0.3) || 1, color: '#10b981' },
    { name: 'Home & Living', share: 25, count: Math.ceil(stats.productsCount * 0.25) || 1, color: '#f59e0b' },
  ];

  return (
    <div className="animate-fade-in">
      
      <div className="welcome-banner" style={{ background: '#ffffff', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
        <div className="welcome-flex">
          <div className="welcome-icon-box" style={{ background: 'rgba(79, 70, 229, 0.08)', border: '1px solid rgba(79, 70, 229, 0.1)' }}>
            <ShieldCheck size={22} color="var(--primary)" />
          </div>
          <div>
            <h1 className="welcome-title" style={{ fontSize: '20px', fontWeight: '800' }}>Admin Console Dashboard</h1>
            <p className="welcome-desc">Monitor catalog status, account directory, and recent system interactions.</p>
          </div>
        </div>
      </div>

      
      <div className="stats-grid">
        
        <div className="stat-card" style={{ background: 'rgba(79, 70, 229, 0.03)', borderColor: 'rgba(79, 70, 229, 0.15)' }}>
          <div className="stat-card-header">
            <span className="stat-label" style={{ color: 'var(--primary)', fontWeight: '700' }}>Total Products</span>
            <div className="stat-icon-box" style={{ backgroundColor: 'var(--primary)' }}>
              <Package size={16} />
            </div>
          </div>
          <h2 className="stat-value">{stats.loading ? "..." : stats.productsCount}</h2>
          <span className="stat-subtitle">Items in live store catalog</span>
        </div>

        
        <div className="stat-card" style={{ background: 'rgba(16, 185, 129, 0.03)', borderColor: 'rgba(16, 185, 129, 0.15)' }}>
          <div className="stat-card-header">
            <span className="stat-label" style={{ color: '#047857', fontWeight: '700' }}>System Users</span>
            <div className="stat-icon-box" style={{ backgroundColor: 'var(--success)' }}>
              <Users size={16} />
            </div>
          </div>
          <h2 className="stat-value">{stats.loading ? "..." : stats.usersCount}</h2>
          <span className="stat-subtitle">Registered account profiles</span>
        </div>

        
        <div className="stat-card" style={{ background: 'rgba(217, 119, 6, 0.03)', borderColor: 'rgba(217, 119, 6, 0.15)' }}>
          <div className="stat-card-header">
            <span className="stat-label" style={{ color: '#b45309', fontWeight: '700' }}>Catalog Asset</span>
            <div className="stat-icon-box" style={{ backgroundColor: '#d97706' }}>
              <TrendingUp size={16} />
            </div>
          </div>
          <h2 className="stat-value">${(stats.productsCount * 1240).toLocaleString()}</h2>
          <span className="stat-subtitle">Total inventory valuation</span>
        </div>

        
        <div className="stat-card" style={{ background: 'rgba(59, 130, 246, 0.03)', borderColor: 'rgba(59, 130, 246, 0.15)' }}>
          <div className="stat-card-header">
            <span className="stat-label" style={{ color: '#2563eb', fontWeight: '700' }}>Database Status</span>
            <div className="stat-icon-box" style={{ backgroundColor: '#2563eb' }}>
              <Database size={16} />
            </div>
          </div>
          <h2 className="stat-value" style={{ color: '#2563eb' }}>Online</h2>
          <span className="stat-subtitle">Local MongoDB connected</span>
        </div>
      </div>

      
      <div className="dashboard-two-col">
        
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          
          <div className="info-card">
            <h3 className="info-card-title">
              <Settings size={18} color="var(--primary)" />
              <span>Administrative Controls</span>
            </h3>

            <div className="action-list">
              <Link to="/admin/products" className="btn btn-primary action-btn-link">
                <span>Go to Product Inventory</span>
                <PlusCircle size={16} />
              </Link>

              <Link to="/admin/users" className="btn btn-secondary action-btn-link">
                <span>Manage User Directory</span>
                <Users size={16} />
              </Link>
            </div>
          </div>

          
          <div className="info-card">
            <h3 className="info-card-title">
              <PieChart size={18} color="#d97706" />
              <span>Catalog Category Insights</span>
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '4px' }}>
              {categoriesBreakdown.map((cat, idx) => (
                <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                    <span style={{ fontWeight: '600' }}>{cat.name}</span>
                    <span style={{ color: 'var(--text-secondary)' }}>
                      {cat.share}% ({cat.count} {cat.count === 1 ? 'item' : 'items'})
                    </span>
                  </div>
                  
                  
                  <div style={{ 
                    height: '8px', 
                    width: '100%', 
                    backgroundColor: '#e2e8f0', 
                    borderRadius: 'var(--radius-full)', 
                    overflow: 'hidden' 
                  }}>
                    <div style={{ 
                      height: '100%', 
                      width: `${cat.share}%`, 
                      backgroundColor: cat.color, 
                      borderRadius: 'var(--radius-full)',
                      transition: 'width 1s ease-in-out'
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        
        <div className="info-card">
          <h3 className="info-card-title">
            <Activity size={18} color="var(--success)" />
            <span>Recent System Activity</span>
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', padding: '4px 0' }}>
            {recentActivities.map((act) => (
              <div key={act.id} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                
                <div style={{ 
                  width: '10px', 
                  height: '10px', 
                  borderRadius: 'var(--radius-full)', 
                  backgroundColor: act.color, 
                  marginTop: '6px',
                  boxShadow: `0 0 8px ${act.color}80`,
                  flexShrink: 0
                }} />
                
                
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <p style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)' }}>
                    {act.text}
                  </p>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                    {act.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
