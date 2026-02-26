import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user, data, updateData } = useAuth();
  const [activeTab, setActiveTab] = useState('bookings');
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [profile, setProfile] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '123-456-7890',
    location: 'New York, NY',
    bio: 'Service enthusiast looking for quality professionals.'
  });

  // Get user's bookings
  const userBookings = data.bookings.filter(b => b.userId === user?.id);
  const pendingBookings = userBookings.filter(b => b.status === 'pending' || b.status === 'accepted');
  const completedBookings = userBookings.filter(b => b.status === 'completed');

  // Get user's reviews
  const userReviews = data.reviews.filter(r => r.userId === user?.id);

  const totalSpent = data.payments
    .filter(p => {
      const booking = data.bookings.find(b => b.id === p.bookingId);
      return booking && booking.userId === user?.id && p.status === 'completed';
    })
    .reduce((sum, p) => sum + p.amount, 0);

  const handleUpdateProfile = () => {
    setShowEditProfile(false);
    alert('Profile updated successfully!');
  };

  if (!user) {
    return (
      <div className="profile-page">
        <div className="login-prompt">
          <h2>Please Login</h2>
          <p>You need to be logged in to view your profile</p>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-cover"></div>
        <div className="profile-info-section">
          <div className="profile-avatar-large">
            {user.name?.charAt(0)}
          </div>
          <div className="profile-details">
            <h1>{user.name}</h1>
            <p className="profile-email">{user.email}</p>
            <div className="profile-badges">
              <span className="role-badge">{user.role}</span>
              <span className="member-badge">Member since {user.createdAt || '2024'}</span>
            </div>
          </div>
          <button onClick={() => setShowEditProfile(true)} className="btn-edit-profile">
            Edit Profile
          </button>
        </div>
      </div>

      <div className="profile-stats">
        <div className="stat-item">
          <span className="stat-number">{userBookings.length}</span>
          <span className="stat-label">Total Bookings</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">{pendingBookings.length}</span>
          <span className="stat-label">Pending</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">${totalSpent}</span>
          <span className="stat-label">Total Spent</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">{userReviews.length}</span>
          <span className="stat-label">Reviews</span>
        </div>
      </div>

      <div className="profile-tabs">
        <button 
          className={`tab-btn ${activeTab === 'bookings' ? 'active' : ''}`}
          onClick={() => setActiveTab('bookings')}
        >
          📋 My Bookings
        </button>
        <button 
          className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
          onClick={() => setActiveTab('reviews')}
        >
          ⭐ My Reviews
        </button>
        <button 
          className={`tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          ⚙️ Settings
        </button>
      </div>

      <div className="profile-content">
        {activeTab === 'bookings' && (
          <div className="bookings-section">
            <h2>My Bookings</h2>
            
            <div className="bookings-category">
              <h3>Pending/Active ({pendingBookings.length})</h3>
              {pendingBookings.length === 0 ? (
                <p className="empty-message">No pending bookings</p>
              ) : (
                <div className="bookings-list">
                  {pendingBookings.map(booking => {
                    const service = data.services.find(s => s.id === booking.serviceId);
                    const professional = data.users.find(u => u.id === booking.professionalId);
                    return (
                      <div key={booking.id} className="booking-card">
                        <div className="booking-info">
                          <h4>{service?.name}</h4>
                          <p>Professional: {professional?.name}</p>
                          <p>Date: {booking.date}</p>
                        </div>
                        <div className="booking-status">
                          <span className={`status-badge ${booking.status}`}>
                            {booking.status}
                          </span>
                          <span className="booking-amount">${booking.amount}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="bookings-category">
              <h3>Completed ({completedBookings.length})</h3>
              {completedBookings.length === 0 ? (
                <p className="empty-message">No completed bookings yet</p>
              ) : (
                <div className="bookings-list">
                  {completedBookings.map(booking => {
                    const service = data.services.find(s => s.id === booking.serviceId);
                    const professional = data.users.find(u => u.id === booking.professionalId);
                    return (
                      <div key={booking.id} className="booking-card completed">
                        <div className="booking-info">
                          <h4>{service?.name}</h4>
                          <p>Professional: {professional?.name}</p>
                          <p>Date: {booking.date}</p>
                        </div>
                        <div className="booking-status">
                          <span className="status-badge completed">Completed</span>
                          <span className="booking-amount">${booking.amount}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="reviews-section">
            <h2>My Reviews</h2>
            
            {userReviews.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">⭐</div>
                <h4>No reviews yet</h4>
                <p>Complete a booking to leave a review</p>
              </div>
            ) : (
              <div className="reviews-list">
                {userReviews.map(review => {
                  const service = data.services.find(s => s.id === review.serviceId);
                  const professional = data.users.find(u => u.id === review.professionalId);
                  return (
                    <div key={review.id} className="review-card">
                      <div className="review-header">
                        <div>
                          <h4>{service?.name}</h4>
                          <p>Professional: {professional?.name}</p>
                        </div>
                        <div className="review-rating">
                          {[1,2,3,4,5].map(star => (
                            <span key={star} className={star <= review.rating ? 'filled' : ''}>★</span>
                          ))}
                        </div>
                      </div>
                      <p className="review-comment">"{review.comment}"</p>
                      <span className="review-date">{review.date}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="settings-section">
            <h2>Account Settings</h2>
            
            <div className="settings-form">
              <div className="form-group">
                <label>Full Name</label>
                <input 
                  type="text" 
                  value={profile.name}
                  onChange={(e) => setProfile({...profile, name: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input 
                  type="email" 
                  value={profile.email}
                  disabled
                />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input 
                  type="tel" 
                  value={profile.phone}
                  onChange={(e) => setProfile({...profile, phone: e.target.value})}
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
              <div className="form-group">
                <label>Bio</label>
                <textarea 
                  value={profile.bio}
                  onChange={(e) => setProfile({...profile, bio: e.target.value})}
                  rows="4"
                />
              </div>
              <button onClick={handleUpdateProfile} className="btn-primary">
                Save Changes
              </button>
            </div>

            <div className="settings-section">
              <h3>Notification Preferences</h3>
              <div className="setting-item">
                <input type="checkbox" id="emailNotif" defaultChecked />
                <label htmlFor="emailNotif">Email notifications for bookings</label>
              </div>
              <div className="setting-item">
                <input type="checkbox" id="smsNotif" defaultChecked />
                <label htmlFor="smsNotif">SMS notifications</label>
              </div>
              <div className="setting-item">
                <input type="checkbox" id="marketingNotif" />
                <label htmlFor="marketingNotif">Marketing emails</label>
              </div>
            </div>

            <div className="settings-section danger-zone">
              <h3>Danger Zone</h3>
              <button className="btn-danger">Delete Account</button>
            </div>
          </div>
        )}
      </div>

      {showEditProfile && (
        <div className="modal-overlay" onClick={() => setShowEditProfile(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Edit Profile</h2>
            <div className="form-group">
              <label>Name</label>
              <input 
                type="text" 
                value={profile.name}
                onChange={(e) => setProfile({...profile, name: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" value={profile.email} disabled />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input 
                type="tel" 
                value={profile.phone}
                onChange={(e) => setProfile({...profile, phone: e.target.value})}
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
            <div className="modal-actions">
              <button onClick={() => setShowEditProfile(false)} className="btn-secondary">
                Cancel
              </button>
              <button onClick={handleUpdateProfile} className="btn-primary">
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
