import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { ShoppingBag, LayoutDashboard, LogIn, LogOut, Package, Tag } from 'lucide-react';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    const fetchProducts = async () => {
      try {
        const res = await api.get('/products/all');
        setProducts(res.data);
      } catch (err) {
        console.error("Failed to load products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  return (
    <div className="animate-fade-in">
    
      <header className="header-nav">
        <div className="header-container">
          
         
          <Link to="/" className="logo-link">
            <div className="logo-box">
              <ShoppingBag size={18} color="#fff" />
            </div>
            <span>StoreX</span>
          </Link>

          <div className="nav-actions">
            {user ? (
              <>
                <span className="nav-username">
                  Hello, <strong>{user.name}</strong>
                </span>

                {user.role === 'admin' && (
                  <Link to="/admin" className="btn btn-primary">
                    <LayoutDashboard size={14} />
                    <span>Admin Panel</span>
                  </Link>
                )}

                <button onClick={handleLogout} className="btn btn-secondary">
                  <LogOut size={14} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-secondary">
                  <LogIn size={14} />
                  <span>Login</span>
                </Link>
                <Link to="/register" className="btn btn-primary">
                  <span>Register</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <section className="hero-section">
        <h1 className="hero-title">
          Explore Next Generation Products
        </h1>
        <p className="hero-desc">
          Welcome to StoreX. Our curated collection offers the premium and state of the art items. Fully managed by our smart admin interface.
        </p>
        
        {!user && (
          <div className="hero-btns">
            <Link to="/register" className="btn btn-primary">Start Exploring</Link>
            <Link to="/login" className="btn btn-secondary">Admin Console</Link>
          </div>
        )}
      </section>

    
      <main className="main-container">
        <h2 className="section-title">
          Featured Collection
        </h2>

        {loading ? (
          <div style={{ textAlign: "center", padding: "40px 0", color: "var(--text-secondary)" }}>
            <p>Loading premium collection...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="info-card" style={{ textAlign: "center", padding: "40px 20px" }}>
            <Package size={36} color="var(--text-muted)" style={{ margin: "0 auto 12px auto" }} />
            <h3 style={{ fontSize: "16px", fontWeight: "600" }}>No Products Available</h3>
            <p style={{ color: "var(--text-secondary)", marginTop: "6px", fontSize: "13px" }}>
              Our catalog is currently empty. Login as an Admin to add products through the administrative panel.
            </p>
          </div>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <div key={product._id} className="product-card">
                
                
                <div className="product-image-box">
                  {product.image ? (
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="product-image"
                      onError={(e) => {
                        e.target.style.display = "none";
                        e.target.nextSibling.style.display = "flex";
                      }}
                    />
                  ) : null}
                  
                  <div className="product-fallback" style={{ display: product.image ? "none" : "flex" }}>
                    <Package size={32} />
                    <span style={{ fontSize: "11px" }}>No Preview</span>
                  </div>

                  <span className="badge badge-category product-category-badge">
                    <Tag size={10} style={{ marginRight: "3px" }} />
                    {product.category || "General"}
                  </span>
                </div>

                
                <div className="product-details">
                  <h3 className="product-title">{product.name}</h3>
                  <p className="product-desc">{product.description || "No description provided."}</p>
                  
                  <div className="product-footer">
                    <span className="product-price">
                      ${Number(product.price || 0).toLocaleString()}
                    </span>
                    <button className="btn btn-secondary" style={{ padding: "6px 12px", fontSize: "12px" }}>
                      Details
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </main>

      
      <footer className="footer-nav">
        <p>&copy; 2026 StoreX. Designed with passion and state-of-the-art admin control.</p>
      </footer>
    </div>
  );
};

export default Home;
