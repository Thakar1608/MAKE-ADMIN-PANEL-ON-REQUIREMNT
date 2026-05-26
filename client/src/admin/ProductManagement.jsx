import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Tag, 
  Package, 
  X,
  Sparkles 
} from 'lucide-react';

const ProductManagement = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('add'); 
  const [currentProductId, setCurrentProductId] = useState(null);
  
  const [form, setForm] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    image: ''
  });

  const [formError, setFormError] = useState('');
  const [submitLoading, setSubmitLoading] = useState(false);

  const fetchProducts = async () => {
    try {
      const res = await api.get('/products/all');
      setProducts(res.data);
    } catch (err) {
      console.error("Failed to fetch products:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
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
      description: '',
      category: '',
      price: '',
      image: ''
    });
    setFormError('');
    setModalType('add');
    setIsModalOpen(true);
  };

  const openEditModal = (product) => {
    setForm({
      name: product.name,
      description: product.description || '',
      category: product.category || '',
      price: product.price || '',
      image: product.image || ''
    });
    setCurrentProductId(product._id);
    setFormError('');
    setModalType('edit');
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setSubmitLoading(true);

    try {
      if (modalType === 'add') {
        const res = await api.post('/products/create', form);
        alert(res.data.message || "Product created successfully!");
      } else {
        const res = await api.put(`/products/update/${currentProductId}`, form);
        alert(res.data.message || "Product updated successfully!");
      }
      setIsModalOpen(false);
      fetchProducts();
    } catch (err) {
      console.error("Form error:", err);
      setFormError(err.response?.data?.message || "Something went wrong. Please check your data.");
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete product "${name}"?`)) {
      try {
        const res = await api.delete(`/products/delete/${id}`);
        alert(res.data.message || "Product deleted successfully!");
        fetchProducts();
      } catch (err) {
        console.error("Failed to delete product:", err);
        alert(err.response?.data?.message || "Failed to delete product.");
      }
    }
  };


  const filteredProducts = products.filter(product => {
    const term = searchTerm.toLowerCase();
    return (
      product.name?.toLowerCase().includes(term) ||
      product.category?.toLowerCase().includes(term) ||
      product.description?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="animate-fade-in">
      
    
      <div className="panel-header">
        <div>
          <h1 className="panel-title">Products Inventory</h1>
          <p className="panel-subtitle">Add, update, or remove items from your store catalog.</p>
        </div>

        <button onClick={openAddModal} className="btn btn-primary">
          <Plus size={16} />
          <span>Add Product</span>
        </button>
      </div>

      
      <div className="filter-bar">
        <div className="search-wrapper">
          <Search size={16} color="var(--text-muted)" className="search-icon" />
          <input 
            type="text" 
            placeholder="Search catalog..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field search-input"
          />
        </div>
      </div>

      
      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-secondary)' }}>
          <p>Fetching active product registry...</p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="info-card" style={{ textAlign: 'center', padding: '40px 20px' }}>
          <Package size={36} color="var(--text-muted)" style={{ margin: "0 auto 12px auto" }} />
          <h3 style={{ fontSize: '16px', fontWeight: '600' }}>No Products Found</h3>
          <p style={{ color: 'var(--text-secondary)', marginTop: '6px', fontSize: '13px' }}>
            {searchTerm ? "No items match your search filter criteria." : "Get started by adding your first store catalog product."}
          </p>
        </div>
      ) : (
        <div className="premium-table-wrapper">
          <table className="premium-table">
            <thead>
              <tr>
                <th>Preview</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Description</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product._id}>
                  
                  <td className="table-image-cell">
                    <div className="table-image-box">
                      {product.image ? (
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block'; }}
                        />
                      ) : null}
                      <Package size={16} color="var(--text-muted)" style={{ display: product.image ? 'none' : 'block' }} />
                    </div>
                  </td>

                  
                  <td style={{ fontWeight: '600', color: '#000' }}>
                    {product.name}
                  </td>

                  
                  <td>
                    <span className="badge badge-category">
                      <Tag size={10} style={{ marginRight: '3px' }} />
                      {product.category || 'General'}
                    </span>
                  </td>

                  
                  <td style={{ fontWeight: '700', color: 'var(--primary)' }}>
                    ${Number(product.price || 0).toLocaleString()}
                  </td>

                  
                  <td style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {product.description || '-'}
                  </td>

                  
                  <td style={{ textAlign: 'right' }}>
                    <div className="action-group">
                      <button 
                        onClick={() => openEditModal(product)} 
                        className="btn btn-secondary action-btn"
                        title="Edit Product"
                      >
                        <Edit3 size={13} />
                      </button>
                      <button 
                        onClick={() => handleDelete(product._id, product.name)} 
                        className="btn btn-danger action-btn"
                        title="Delete Product"
                      >
                        <Trash2 size={13} />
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
                <Sparkles size={16} color="var(--primary)" />
                <span>{modalType === 'add' ? 'Create New Product' : 'Modify Product'}</span>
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

            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Product Title *</label>
                <input 
                  type="text" 
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Mechanical Keyboard"
                  required
                  className="input-field"
                />
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label>Category</label>
                  <input 
                    type="text" 
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    placeholder="e.g. Electronics"
                    className="input-field"
                  />
                </div>
                <div className="form-group">
                  <label>Price ($) *</label>
                  <input 
                    type="number" 
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    placeholder="e.g. 129"
                    required
                    min="0"
                    step="0.01"
                    className="input-field"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Image URL</label>
                <input 
                  type="url" 
                  name="image"
                  value={form.image}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                  className="input-field"
                />
              </div>

              <div className="form-group">
                <label>Product Description</label>
                <textarea 
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe your item details..."
                  rows="3"
                  className="input-field"
                  style={{ resize: 'none', fontFamily: 'inherit' }}
                />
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
                  {submitLoading ? 'Saving...' : 'Save Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default ProductManagement;