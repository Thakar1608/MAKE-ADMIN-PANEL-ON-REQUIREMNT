import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  LogOut, 
  Home as HomeIcon, 
  Menu, 
  X, 
  UserCheck 
} from 'lucide-react';

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user') || '{"name":"Admin","email":""}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={18} />, end: true },
    { name: 'Products', path: '/admin/products', icon: <Package size={18} /> },
    { name: 'Users', path: '/admin/users', icon: <Users size={18} /> },
  ];

  return (
    <div className="admin-container">
      
      
      <aside className={`sidebar ${sidebarOpen ? '' : 'collapsed'}`}>
        
        
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">
            <UserCheck size={18} color="#fff" />
          </div>
          <span className="sidebar-logo-text">
            Admin<span>Hub</span>
          </span>
        </div>

        
        <div className="sidebar-profile">
          <div className="sidebar-avatar">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="sidebar-profile-info">
            <h4 className="sidebar-profile-name">{user.name}</h4>
            <p className="sidebar-profile-email">{user.email}</p>
          </div>
        </div>

        
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.end}
              className={({ isActive }) => 
                `sidebar-nav-item ${isActive ? 'active' : ''}`
              }
            >
              {item.icon}
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        
        <div className="sidebar-footer">
          <Link to="/" className="btn btn-secondary sidebar-footer-btn">
            <HomeIcon size={16} />
            <span>Storefront</span>
          </Link>
          <button 
            onClick={handleLogout} 
            className="btn btn-danger sidebar-footer-btn"
          >
            <LogOut size={16} />
            <span>Log Out</span>
          </button>
        </div>
      </aside>

      
      <div className="main-content">
        
        
        <header className="top-header">
          
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="hamburger-btn"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          
          <div className="nav-actions">
            <span className="badge badge-admin">
              System Admin Console
            </span>
          </div>
        </header>

        
        <main className="workspace-body">
          <Outlet />
        </main>
      </div>

    </div>
  );
};

export default AdminLayout;
