import React from 'react'
import { Route, Routes, Navigate } from 'react-router-dom'
import Register from './pages/Register'
import Login from './pages/Login'
import Home from './pages/Home'
import AdminLayout from './admin/AdminLayout'
import AdminDashboard from './admin/AdminDashboard'
import ProductManagement from './admin/ProductManagement'
import UserManagement from './admin/UserManagement'


const ProtectedAdminRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  if (!token || user.role !== 'admin') {

    return <Navigate to="/login" replace />;
  }

  return children;
};

const App = () => {
  return (
    <Routes>

      <Route path='/' element={<Home />} />
      <Route path='/register' element={<Register />} />
      <Route path='/login' element={<Login />} />

      
      <Route 
        path='/admin' 
        element={
          <ProtectedAdminRoute>
            <AdminLayout />
          </ProtectedAdminRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path='products' element={<ProductManagement />} />
        <Route path='users' element={<UserManagement />} />
      </Route>
      <Route path='*' element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App