import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

const AdminDashboard = () => {
  const { user, data, updateData, getStats } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const stats = getStats();

  const handleVerifyProfessional = (id) => {
    const updated = data.users.map(u => 
      u.id === id ? { ...u, verified: true } : u
    );
    updateData('users', updated);
  };

  const handleRejectProfessional = (id) => {
    const updated = data.users.filter(u => u.id !== id);
    updateData('users', updated);
  };

  const handleDeleteUser = (id) => {
    const updated = data.users.filter(u => u.id !== id);
    updateData('users', updated);
  };

  const handleAddCategory = () => {
    if (newCategory.trim()) {
      const category = {
        id: data.categories.length + 1,
        name: newCategory,
        count: 0
      };
      updateData('categories', [...data.categories, category]);
      setNewCategory("");
      setShowAddCategory(false);
    }
  };

  const handleDeleteCategory = (id) => {
    const updated = data.categories.filter(c => c.id !== id);
    updateData('categories', updated);
  };

  const professionals = data.users.filter(u => u.role === 'professional');
  const regularUsers = data.users.filter(u => u.role === 'user');

  return (
    <div className="dashboard-container">
      <div className="dashboard-sidebar">
        <div className="sidebar-header">
          <h3>Admin Panel</h3>
          <p>Welcome, {user?.name}</p>
        </div>
        <ul className="sidebar-menu">
          <li 
            className={activeTab === 'overview' ? 'active' : ''} 
            onClick={() => setActiveTab('overview')}
          >
            📊 Overview
          </li>
          <li 
            className={activeTab === 'users' ? 'active' : ''} 
            onClick={() => setActiveTab('users')}
          >
            👥 Users
          </li>
          <li 
            className={activeTab === 'professionals' ? 'active' : ''} 
            onClick={() => setActiveTab('professionals')}
          >
            🔧 Professionals
          </li>
          <li 
            className={activeTab === 'services' ? 'active' : ''} 
            onClick={() => setActiveTab('services')}
          >
            📋 Categories
          </li>
          <li 
            className={activeTab === 'payments' ? 'active' : ''} 
            onClick={() => setActiveTab('payments')}
          >
            💰 Payments
          </li>
          <li 
            className={activeTab === 'tickets' ? 'active' : ''} 
            onClick={() => setActiveTab('tickets')}
          >
            🎫 Tickets
          </li>
        </ul>
      </div>

      <div className="dashboard-content">
        {activeTab === 'overview' && (
          <div className="dashboard-overview">
            <h2>Platform Overview</h2>
            
            <div className="stats-grid">
              <div className="stat-card stat-primary">
                <div className="stat-icon">👥</div>
                <div className="stat-info">
                  <h3>{stats.totalUsers}</h3>
                  <p>Total Users</p>
                </div>
              </div>
              <div className="stat-card stat-success">
                <div className="stat-icon">🔧</div>
                <div className="stat-info">
                  <h3>{stats.totalProfessionals}</h3>
                  <p>Professionals</p>
                </div>
              </div>
              <div className="stat-card stat-warning">
                <div className="stat-icon">✓</div>
                <div className="stat-info">
                  <h3>{stats.verifiedProfessionals}</h3>
                  <p>Verified</p>
                </div>
              </div>
              <div className="stat-card stat-info">
                <div className="stat-icon">💵</div>
                <div className="stat-info">
                  <h3>${stats.totalRevenue.toLocaleString()}</h3>
                  <p>Total Revenue</p>
                </div>
              </div>
              <div className="stat-card stat-primary">
                <div className="stat-icon">📋</div>
                <div className="stat-info">
                  <h3>{stats.totalBookings}</h3>
                  <p>Total Bookings</p>
                </div>
              </div>
              <div className="stat-card stat-danger">
                <div className="stat-icon">🎫</div>
                <div className="stat-info">
                  <h3>{stats.openTickets}</h3>
                  <p>Open Tickets</p>
                </div>
              </div>
            </div>

            <div className="dashboard-charts">
              <div className="chart-card">
                <h3>Revenue Trend</h3>
                <div className="chart-placeholder">
                  <div className="bar-chart">
                    <div className="bar" style={{height: '60%'}}><span>$600</span></div>
                    <div className="bar" style={{height: '80%'}}><span>$800</span></div>
                    <div className="bar" style={{height: '40%'}}><span>$400</span></div>
                    <div className="bar" style={{height: '90%'}}><span>$900</span></div>
                    <div className="bar" style={{height: '70%'}}><span>$700</span></div>
                    <div className="bar" style={{height: '50%'}}><span>$500</span></div>
                  </div>
                  <div className="chart-labels">
                    <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
                  </div>
                </div>
              </div>
              
              <div className="chart-card">
                <h3>Service Categories</h3>
                <div className="category-stats">
                  {data.categories.map(cat => (
                    <div key={cat.id} className="category-stat">
                      <span className="category-name">{cat.name}</span>
                      <div className="category-bar">
                        <div className="category-fill" style={{width: `${(cat.count / 15) * 100}%`}}></div>
                      </div>
                      <span className="category-count">{cat.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="recent-activity">
              <h3>Recent Bookings</h3>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>User</th>
                    <th>Service</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {data.bookings.slice(0, 5).map(booking => (
                    <tr key={booking.id}>
                      <td>#{booking.id}</td>
                      <td>User #{booking.userId}</td>
                      <td>Service #{booking.serviceId}</td>
                      <td>${booking.amount}</td>
                      <td>
                        <span className={`status-badge ${booking.status}`}>
                          {booking.status}
                        </span>
                      </td>
                      <td>{booking.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="dashboard-section">
            <h2>User Management</h2>
            <div className="section-stats">
              <div className="mini-stat">
                <span className="mini-stat-number">{regularUsers.length}</span>
                <span className="mini-stat-label">Regular Users</span>
              </div>
              <div className="mini-stat">
                <span className="mini-stat-number">{professionals.length}</span>
                <span className="mini-stat-label">Professionals</span>
              </div>
            </div>
            
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.users.map(u => (
                  <tr key={u.id}>
                    <td>#{u.id}</td>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>
                      <span className={`role-badge ${u.role}`}>
                        {u.role}
                      </span>
                    </td>
                    <td>
                      {u.role === 'professional' && (
                        <span className={`status-badge ${u.verified ? 'verified' : 'pending'}`}>
                          {u.verified ? 'Verified' : 'Pending'}
                        </span>
                      )}
                      {u.role !== 'professional' && (
                        <span className="status-badge active">Active</span>
                      )}
                    </td>
                    <td>
                      {u.role !== 'admin' && (
                        <button 
                          onClick={() => handleDeleteUser(u.id)}
                          className="btn-danger btn-sm"
                        >
                          Delete
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'professionals' && (
          <div className="dashboard-section">
            <h2>Professional Management</h2>
            
            <div className="pending-professionals">
              <h3>Pending Approvals</h3>
              {professionals.filter(p => !p.verified).length === 0 ? (
                <p className="empty-message">No pending professional applications</p>
              ) : (
                <div className="cards-grid">
                  {professionals.filter(p => !p.verified).map(p => (
                    <div key={p.id} className="pending-card">
                      <div className="pending-header">
                        <h4>{p.name}</h4>
                        <span className="pending-badge">New</span>
                      </div>
                      <p className="pending-email">{p.email}</p>
                      <p className="pending-skills">Skills: {p.skills?.join(', ') || 'Not specified'}</p>
                      <p className="pending-rate">Rate: ${p.hourlyRate}/hr</p>
                      <div className="pending-actions">
                        <button 
                          onClick={() => handleVerifyProfessional(p.id)}
                          className="btn-success"
                        >
                          Approve
                        </button>
                        <button 
                          onClick={() => handleRejectProfessional(p.id)}
                          className="btn-danger"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="verified-professionals">
              <h3>Verified Professionals</h3>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Skills</th>
                    <th>Rate</th>
                    <th>Services</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {professionals.filter(p => p.verified).map(p => (
                    <tr key={p.id}>
                      <td>#{p.id}</td>
                      <td>{p.name}</td>
                      <td>{p.skills?.join(', ') || '-'}</td>
                      <td>${p.hourlyRate}/hr</td>
                      <td>{data.services.filter(s => s.professionalId === p.id).length}</td>
                      <td>
                        <span className="status-badge verified">Verified</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'services' && (
          <div className="dashboard-section">
            <h2>Service Categories</h2>
            
            <div className="section-actions">
              <button 
                onClick={() => setShowAddCategory(!showAddCategory)}
                className="btn-primary"
              >
                {showAddCategory ? 'Cancel' : '+ Add Category'}
              </button>
            </div>

            {showAddCategory && (
              <div className="add-category-form">
                <input
                  type="text"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="Category name"
                />
                <button onClick={handleAddCategory} className="btn-success">
                  Add
                </button>
              </div>
            )}

            <div className="categories-grid">
              {data.categories.map(cat => (
                <div key={cat.id} className="category-card">
                  <div className="category-icon">📁</div>
                  <h4>{cat.name}</h4>
                  <p>{cat.count} services</p>
                  <button 
                    onClick={() => handleDeleteCategory(cat.id)}
                    className="btn-danger btn-sm"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>

            <div className="all-services">
              <h3>All Services</h3>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Service</th>
                    <th>Category</th>
                    <th>Professional</th>
                    <th>Price</th>
                    <th>Rating</th>
                    <th>Jobs</th>
                  </tr>
                </thead>
                <tbody>
                  {data.services.map(s => (
                    <tr key={s.id}>
                      <td>{s.name}</td>
                      <td>{s.category}</td>
                      <td>{data.users.find(u => u.id === s.professionalId)?.name || 'Unknown'}</td>
                      <td>${s.price}</td>
                      <td>{s.rating > 0 ? s.rating + ' ★' : 'New'}</td>
                      <td>{s.jobs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'payments' && (
          <div className="dashboard-section">
            <h2>Payment Management</h2>
            
            <div className="stats-grid">
              <div className="stat-card stat-success">
                <div className="stat-icon">✓</div>
                <div className="stat-info">
                  <h3>${data.payments.filter(p => p.status === 'completed').reduce((s, p) => s + p.amount, 0).toLocaleString()}</h3>
                  <p>Completed Payments</p>
                </div>
              </div>
              <div className="stat-card stat-warning">
                <div className="stat-icon">⏳</div>
                <div className="stat-info">
                  <h3>${data.payments.filter(p => p.status === 'pending').reduce((s, p) => s + p.amount, 0).toLocaleString()}</h3>
                  <p>Pending Payments</p>
                </div>
              </div>
              <div className="stat-card stat-info">
                <div className="stat-icon">📊</div>
                <div className="stat-info">
                  <h3>{data.payments.length}</h3>
                  <p>Total Transactions</p>
                </div>
              </div>
            </div>

            <h3>All Transactions</h3>
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Booking</th>
                  <th>Amount</th>
                  <th>Method</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {data.payments.map(p => (
                  <tr key={p.id}>
                    <td>#{p.id}</td>
                    <td>Booking #{p.bookingId}</td>
                    <td>${p.amount}</td>
                    <td className="method-badge">{p.method}</td>
                    <td>
                      <span className={`status-badge ${p.status}`}>
                        {p.status}
                      </span>
                    </td>
                    <td>{p.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'tickets' && (
          <div className="dashboard-section">
            <h2>Support Tickets</h2>
            
            <div className="ticket-stats">
              <div className="mini-stat">
                <span className="mini-stat-number">{data.tickets.filter(t => t.status === 'open').length}</span>
                <span className="mini-stat-label">Open</span>
              </div>
              <div className="mini-stat">
                <span className="mini-stat-number">{data.tickets.filter(t => t.status === 'resolved').length}</span>
                <span className="mini-stat-label">Resolved</span>
              </div>
            </div>

            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>User</th>
                  <th>Subject</th>
                  <th>Message</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {data.tickets.map(t => (
                  <tr key={t.id}>
                    <td>#{t.id}</td>
                    <td>User #{t.userId}</td>
                    <td>{t.subject}</td>
                    <td className="message-cell">{t.message}</td>
                    <td>
                      <span className={`status-badge ${t.status}`}>
                        {t.status}
                      </span>
                    </td>
                    <td>{t.createdAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
