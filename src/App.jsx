import React from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'

import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Sidebar from './components/layout/Sidebar'
import Homepage from './pages/Homepage'
import Login from './pages/Login'
import Signup from './pages/Signup'

import AdminDashboard from './pages/admin/AdminDashboard'
import Logs from './pages/admin/Logs'
import AdminSettings from './pages/admin/Settings'
import ManageProducts from './pages/admin/ManageProducts'
import ProtectedRoute from './components/ProtectedRoute'

import UserDashboard from './pages/user/UserDashboard'
import SystemStatus from './pages/user/SystemStatus'
import Performance from './pages/user/Performance'
import BrowsePolicies from './pages/user/BrowsePolicies'
import PolicyDetail from './pages/user/PolicyDetail'

export default function App() {
  return (
    <div className="app-root">
      <Header />
      <div className="app-layout">
        <Sidebar />

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Homepage />} />

            {/* Auth pages */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* User pages */}
            <Route path="/user" element={<UserDashboard />} />
            <Route path="/user/status" element={<SystemStatus />} />
            <Route path="/user/performance" element={<Performance />} />
            <Route path="/policies" element={<BrowsePolicies />} />
            <Route path="/policies/:id" element={<PolicyDetail />} />

            {/* Admin pages */}
            <Route path="/admin" element={<ProtectedRoute requiredRole="admin"><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/logs" element={<ProtectedRoute requiredRole="admin"><Logs /></ProtectedRoute>} />
            <Route path="/admin/settings" element={<ProtectedRoute requiredRole="admin"><AdminSettings /></ProtectedRoute>} />
            <Route path="/admin/manage-products" element={<ProtectedRoute requiredRole="admin"><ManageProducts /></ProtectedRoute>} />
          </Routes>
        </main>
      </div>
      <Footer />
    </div>
  )
}
