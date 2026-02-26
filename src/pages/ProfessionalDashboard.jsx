import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

const ProfessionalDashboard = () => {
  const { user, data, updateData } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [showAddService, setShowAddService] = useState(false);
  const [newService, setNewService] = useState({
    name: '',
    category: '',
    description: '',
    price: ''
  });
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [profile, setProfile] = useState({
    bio: 'Experienced professional offering quality services.',
    hourlyRate: 50,
    skills: ['Web Design', 'React'],
    location: 'New York, NY'
  });

  // Get current professional's data
  const professionalId = user?.id || 2;
  const myServices = data.services.filter(s => s.professionalId === professionalId);
  const myBookings = data.bookings.filter(b => b.professionalId === professionalId);
  const myReviews = data.reviews.filter(r => r.professionalId === professionalId);
  
  const totalEarnings = data.payments
    .filter(p => {
      const booking = data.bookings.find(b => b.id === p.bookingId);
      return booking && booking.professionalId === professionalId && p.status === 'completed';
    })
    .reduce((sum, p) => sum + p.amount, 0);

  const pendingRequests = myBookings.filter(b => b.status === 'pending');
  const completedJobs = myBookings.filter(b => b.status === 'completed');

  const handleAddService = () => {
    if (newService.name && newService.category && newService.price) {
      const service = {
        id: data.services.length + 1,
        professionalId,
        name: newService.name,
        category: newService.category,
        description: newService.description,
        price: parseInt(newService.price),
        rating: 0,
        jobs: 0
      };
      updateData('services', [...data.services, service]);
      setNewService({ name: '', category: '', description: '', price: '' });
      setShowAddService(false);
    }
  };

  const handleDeleteService = (id) => {
    const updated = data.services.filter(s => s.id !== id);
    updateData('services', updated);
  };

  const handleAcceptBooking = (id) => {
    const updated = data.bookings.map(b => 
      b.id === id ? { ...b, status: 'accepted' } : b
    );
    updateData('bookings', updated);
  };

  const handleDeclineBooking = (id) => {
    const updated = data.bookings.map(b => 
      b.id === id ? { ...b, status: 'declined' } : b
    );
    updateData('bookings', updated);
  };

  const handleCompleteBooking = (id) => {
    const updated = data.bookings.map(b => 
      b.id === id ? { ...b, status: 'completed' } : b
    );
    updateData('bookings', updated);
    
    // Create payment
    const booking = data.bookings.find(b => b.id === id);
    if (booking) {
      const payment = {
        id: data.payments.length + 1,
        bookingId: id,
        amount: booking.amount,
        method: 'card',
        status: 'completed',
        date: new Date().toISOString().split('T')[0]
      };
      updateData('payments', [...data.payments, payment]);
    }
  };

  const handleUpdateProfile = () => {
    // In a real app, this would update the user in the database
    setShowEditProfile(false);
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-sidebar">
        <div className="sidebar-header">
          <h3>Professional Panel</h3>
          <p>Welcome, {user?.name}</p>
          <span className={`verification-badge ${user?.verified ? 'verified' : 'pending'}`}>
            {user?.verified ? '✓ Verified' : '⏳ Pending Verification'}
          </span>
        </div>
        <ul className="sidebar-menu">
          <li 
            className={activeTab === 'overview' ? 'active' : ''} 
            onClick={() => setActiveTab('overview')}
          >
            📊 Overview
          </li>
          <li 
            className={activeTab === 'services' ? 'active' : ''} 
            onClick={() => setActiveTab('services')}
          >
            🔧 My Services
          </li>
          <li 
            className={activeTab === 'requests' ? 'active' : ''} 
            onClick={() => setActiveTab('requests')}
          >
            📋 Job Requests
            {pendingRequests.length > 0 && (
              <span className="notification-badge">{pendingRequests.length}</span>
            )}
          </li>
          <li 
            className={activeTab === 'earnings' ? 'active' : ''} 
            onClick={() => setActiveTab('earnings')}
          >
            💰 Earnings
          </li>
          <li 
            className={activeTab === 'reviews' ? 'active' : ''} 
            onClick={() => setActiveTab('reviews')}
          >
            ⭐ Reviews
          </li>
          <li 
            className={activeTab === 'profile' ? 'active' : ''} 
            onClick={() => setActiveTab('profile')}
          >
            👤 Profile
          </li>
        </ul>
      </div>

      <div className="dashboard-content">
        {activeTab === 'overview' && (
          <div className="dashboard-overview">
            <h2>Professional Overview</h2>
            
            <div className="stats-grid">
              <div className="stat-card stat-primary">
                <div className="stat-icon">💰</div>
                <div className="stat-info">
                  <h3>${totalEarnings.toLocaleString()}</h3>
                  <p>Total Earnings</p>
                </div>
              </div>
              <div className="stat-card stat-success">
                <div className="stat-icon">✅</div>
                <div className="stat-info">
                  <h3>{completedJobs.length}</h3>
                  <p>Completed Jobs</p>
                </div>
              </div>
              <div className="stat-card stat-warning">
                <div className="stat-icon">⏳</div>
                <div className="stat-info">
                  <h3>{pendingRequests.length}</h3>
                  <p>Pending Requests</p>
                </div>
              </div>
              <div className="stat-card stat-info">
                <div className="stat-icon">⭐</div>
                <div className="stat-info">
                  <h3>{myReviews.length > 0 
                    ? (myReviews.reduce((s, r) => s + r.rating, 0) / myReviews.length).toFixed(1) 
                    : 'New'}</h3>
                  <p>Average Rating</p>
                </div>
              </div>
              <div className="stat-card stat-primary">
                <div className="stat-icon">🔧</div>
                <div className="stat-info">
                  <h3>{myServices.length}</h3>
                  <p>Active Services</p>
                </div>
              </div>
              <div className="stat-card stat-success">
                <div className="stat-icon">👥</div>
                <div className="stat-info">
                  <h3>{myBookings.length}</h3>
                  <p>Total Bookings</p>
                </div>
              </div>
            </div>

            <div className="recent-activity">
              <h3>Recent Job Requests</h3>
              {pendingRequests.length === 0 ? (
                <p className="empty-message">No pending requests</p>
              ) : (
                <div className="requests-list">
                  {pendingRequests.slice(0, 3).map(booking => (
                    <div key={booking.id} className="request-card">
                      <div className="request-info">
                        <h4>Service Request #{booking.id}</h4>
                        <p>Amount: ${booking.amount}</p>
                        <p>Date: {booking.date}</p>
                      </div>
                      <div className="request-actions">
                        <button 
                          onClick={() => handleAcceptBooking(booking.id)}
                          className="btn-success"
                        >
                          Accept
                        </button>
                        <button 
                          onClick={() => handleDeclineBooking(booking.id)}
                          className="btn-danger"
                        >
                          Decline
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'services' && (
          <div className="dashboard-section">
            <div className="section-header">
              <h2>My Services</h2>
              <button 
                onClick={() => setShowAddService(!showAddService)}
                className="btn-primary"
              >
                {showAddService ? 'Cancel' : '+ Add Service'}
              </button>
            </div>

            {showAddService && (
              <div className="add-service-form">
                <h3>Add New Service</h3>
                <div className="form-row">
                  <input
                    type="text"
                    value={newService.name}
                    onChange={(e) => setNewService({...newService, name: e.target.value})}
                    placeholder="Service name"
                  />
                  <select
                    value={newService.category}
                    onChange={(e) => setNewService({...newService, category: e.target.value})}
                  >
                    <option value="">Select Category</option>
                    {data.categories.map(cat => (
                      <option key={cat.id} value={cat.name}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                <textarea
                  value={newService.description}
                  onChange={(e) => setNewService({...newService, description: e.target.value})}
                  placeholder="Service description"
                  rows="3"
                />
                <div className="form-row">
                  <input
                    type="number"
                    value={newService.price}
                    onChange={(e) => setNewService({...newService, price: e.target.value})}
                    placeholder="Price ($)"
                  />
                  <button onClick={handleAddService} className="btn-success">
                    Add Service
                  </button>
                </div>
              </div>
            )}

            <div className="services-grid">
              {myServices.length === 0 ? (
                <p className="empty-message">No services yet. Add your first service!</p>
              ) : (
                myServices.map(service => (
                  <div key={service.id} className="service-card">
                    <div className="service-header">
                      <h4>{service.name}</h4>
                      <span className="service-category">{service.category}</span>
                    </div>
                    <p className="service-description">{service.description}</p>
                    <div className="service-details">
                      <div className="service-price">
                        <span className="price-label">Price:</span>
                        <span className="price-value">${service.price}</span>
                      </div>
                      <div className="service-rating">
                        <span>⭐ {service.rating > 0 ? service.rating : 'New'}</span>
                        <span>({service.jobs} jobs)</span>
                      </div>
                    </div>
                    <div className="service-actions">
                      <button className="btn-primary btn-sm">Edit</button>
                      <button 
                        onClick={() => handleDeleteService(service.id)}
                        className="btn-danger btn-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'requests' && (
          <div className="dashboard-section">
            <h2>Job Requests</h2>

            <div className="requests-tabs">
              <button 
                className={`tab-btn ${activeTab === 'requests' ? 'active' : ''}`}
              >
                Pending ({pendingRequests.length})
              </button>
            </div>

            <div className="requests-list">
              {pendingRequests.length === 0 ? (
                <p className="empty-message">No pending job requests</p>
              ) : (
                pendingRequests.map(booking => (
                  <div key={booking.id} className="request-card full">
                    <div className="request-header">
                      <h4>Job Request #{booking.id}</h4>
                      <span className="request-amount">${booking.amount}</span>
                    </div>
                    <div className="request-details">
                      <p><strong>Service:</strong> {data.services.find(s => s.id === booking.serviceId)?.name}</p>
                      <p><strong>Client:</strong> User #{booking.userId}</p>
                      <p><strong>Date:</strong> {booking.date}</p>
                    </div>
                    <div className="request-actions">
                      <button 
                        onClick={() => handleAcceptBooking(booking.id)}
                        className="btn-success"
                      >
                        Accept Request
                      </button>
                      <button 
                        onClick={() => handleDeclineBooking(booking.id)}
                        className="btn-danger"
                      >
                        Decline
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="accepted-jobs">
              <h3>Accepted Jobs</h3>
              {myBookings.filter(b => b.status === 'accepted').length === 0 ? (
                <p className="empty-message">No accepted jobs</p>
              ) : (
                myBookings.filter(b => b.status === 'accepted').map(booking => (
                  <div key={booking.id} className="request-card accepted">
                    <div className="request-header">
                      <h4>Job #{booking.id}</h4>
                      <span className="request-amount">${booking.amount}</span>
                    </div>
                    <p>Status: <span className="status-badge accepted">Accepted</span></p>
                    <button 
                      onClick={() => handleCompleteBooking(booking.id)}
                      className="btn-success"
                    >
                      Mark as Completed
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="completed-jobs">
              <h3>Completed Jobs</h3>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Service</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {completedJobs.map(booking => (
                    <tr key={booking.id}>
                      <td>#{booking.id}</td>
                      <td>{data.services.find(s => s.id === booking.serviceId)?.name}</td>
                      <td>${booking.amount}</td>
                      <td>{booking.date}</td>
                      <td>
                        <span className="status-badge completed">Completed</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'earnings' && (
          <div className="dashboard-section">
            <h2>Earnings & Payments</h2>

            <div className="stats-grid">
              <div className="stat-card stat-success">
                <div className="stat-icon">💵</div>
                <div className="stat-info">
                  <h3>${totalEarnings.toLocaleString()}</h3>
                  <p>Total Earnings</p>
                </div>
              </div>
              <div className="stat-card stat-warning">
                <div className="stat-icon">⏳</div>
                <div className="stat-info">
                  <h3>${pendingRequests.reduce((s, b) => s + b.amount, 0)}</h3>
                  <p>Pending Amount</p>
                </div>
              </div>
              <div className="stat-card stat-info">
                <div className="stat-icon">📊</div>
                <div className="stat-info">
                  <h3>${totalEarnings > 0 ? Math.round(totalEarnings / completedJobs.length) : 0}</h3>
                  <p>Average per Job</p>
                </div>
              </div>
            </div>

            <h3>Payment History</h3>
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Job</th>
                  <th>Amount</th>
                  <th>Method</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {data.payments
                  .filter(p => {
                    const booking = data.bookings.find(b => b.id === p.bookingId);
                    return booking && booking.professionalId === professionalId;
                  })
                  .map(payment => (
                    <tr key={payment.id}>
                      <td>#{payment.id}</td>
                      <td>Job #{payment.bookingId}</td>
                      <td>${payment.amount}</td>
                      <td className="method-badge">{payment.method}</td>
                      <td>
                        <span className={`status-badge ${payment.status}`}>
                          {payment.status}
                        </span>
                      </td>
                      <td>{payment.date}</td>
                    </tr>
                  ))}
              </tbody>
            </table>

            <div className="payout-section">
              <h3>Request Payout</h3>
              <p>Your available balance: <strong>${totalEarnings}</strong></p>
              <button className="btn-primary">Request Payout</button>
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="dashboard-section">
            <h2>Client Reviews</h2>

            <div className="rating-overview">
              <div className="rating-big">
                <span className="rating-number">
                  {myReviews.length > 0 
                    ? (myReviews.reduce((s, r) => s + r.rating, 0) / myReviews.length).toFixed(1) 
                    : 'N/A'}
                </span>
                <div className="rating-stars">
                  {[1,2,3,4,5].map(star => (
                    <span key={star} className={star <= (myReviews.length > 0 ? myReviews.reduce((s, r) => s + r.rating, 0) / myReviews.length : 0) ? 'filled' : ''}>
                      ★
                    </span>
                  ))}
                </div>
                <span className="rating-count">{myReviews.length} reviews</span>
              </div>
            </div>

            <div className="reviews-list">
              {myReviews.length === 0 ? (
                <p className="empty-message">No reviews yet</p>
              ) : (
                myReviews.map(review => (
                  <div key={review.id} className="review-card">
                    <div className="review-header">
                      <div className="review-rating">
                        {[1,2,3,4,5].map(star => (
                          <span key={star} className={star <= review.rating ? 'filled' : ''}>★</span>
                        ))}
                      </div>
                      <span className="review-date">{review.date}</span>
                    </div>
                    <p className="review-comment">"{review.comment}"</p>
                    <p className="review-service">
                      For: {data.services.find(s => s.id === review.serviceId)?.name}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="dashboard-section">
            <h2>My Profile</h2>

            <div className="profile-section">
              <div className="profile-header">
                <div className="profile-avatar">
                  {user?.name?.charAt(0)}
                </div>
                <div className="profile-info">
                  <h3>{user?.name}</h3>
                  <p>{user?.email}</p>
                  <span className={`verification-badge ${user?.verified ? 'verified' : 'pending'}`}>
                    {user?.verified ? '✓ Verified Professional' : '⏳ Pending Verification'}
                  </span>
                </div>
              </div>

              <div className="profile-form">
                <div className="form-group">
                  <label>Bio</label>
                  <textarea
                    value={profile.bio}
                    onChange={(e) => setProfile({...profile, bio: e.target.value})}
                    rows="4"
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Hourly Rate ($)</label>
                    <input
                      type="number"
                      value={profile.hourlyRate}
                      onChange={(e) => setProfile({...profile, hourlyRate: parseInt(e.target.value)})}
                    />
                  </div>
                  <div className="form-group">
                    <label>Location</label>
                    <input
                      type="text"
                      value={profile.location}
                      onChange={(e) => setProfile({...profile, location: e.target.value})}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Skills (comma separated)</label>
                  <input
                    type="text"
                    value={profile.skills.join(', ')}
                    onChange={(e) => setProfile({...profile, skills: e.target.value.split(', ')})}
                  />
                </div>
                <button onClick={handleUpdateProfile} className="btn-primary">
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfessionalDashboard;
