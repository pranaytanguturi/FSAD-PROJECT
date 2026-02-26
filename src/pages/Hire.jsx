import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Hire = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user, data, updateData } = useAuth();
  
  const serviceId = parseInt(searchParams.get('service')) || null;
  const selectedService = serviceId ? data.services.find(s => s.id === serviceId) : null;
  
  const [selectedServiceId, setSelectedServiceId] = useState(serviceId || "");
  const [showPayment, setShowPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [bookingDetails, setBookingDetails] = useState({
    date: "",
    notes: ""
  });

  const currentService = selectedServiceId 
    ? data.services.find(s => s.id === parseInt(selectedServiceId))
    : null;

  const handleBookService = () => {
    if (!currentService) return;
    
    if (!user) {
      navigate('/login');
      return;
    }
    
    setShowPayment(true);
  };

  const handlePayment = (e) => {
    e.preventDefault();
    
    if (!currentService || !user) return;

    // Create booking
    const booking = {
      id: data.bookings.length + 1,
      userId: user.id,
      serviceId: currentService.id,
      professionalId: currentService.professionalId,
      status: 'pending',
      amount: currentService.price,
      date: bookingDetails.date || new Date().toISOString().split('T')[0],
      notes: bookingDetails.notes
    };

    // Create payment
    const payment = {
      id: data.payments.length + 1,
      bookingId: booking.id,
      amount: currentService.price,
      method: paymentMethod,
      status: 'pending',
      date: new Date().toISOString().split('T')[0]
    };

    updateData('bookings', [...data.bookings, booking]);
    updateData('payments', [...data.payments, payment]);

    alert(`Booking confirmed! Service: ${currentService.name}\nAmount: $${currentService.price}\nPayment Method: ${paymentMethod}`);
    navigate('/');
  };

  if (showPayment && currentService) {
    return (
      <div className="payment-page">
        <div className="payment-container">
          <div className="payment-summary">
            <h2>Booking Summary</h2>
            <div className="summary-item">
              <span>Service:</span>
              <strong>{currentService.name}</strong>
            </div>
            <div className="summary-item">
              <span>Professional:</span>
              <strong>{data.users.find(u => u.id === currentService.professionalId)?.name}</strong>
            </div>
            <div className="summary-item">
              <span>Date:</span>
              <strong>{bookingDetails.date || 'Today'}</strong>
            </div>
            <div className="summary-total">
              <span>Total:</span>
              <span className="total-amount">${currentService.price}</span>
            </div>
          </div>

          <div className="payment-form">
            <h2>Payment Details</h2>
            <form onSubmit={handlePayment}>
              <div className="payment-methods">
                <label className={`method-option ${paymentMethod === 'card' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="method"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span className="method-icon">💳</span>
                  <span className="method-label">Credit/Debit Card</span>
                </label>
                <label className={`method-option ${paymentMethod === 'paypal' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="method"
                    value="paypal"
                    checked={paymentMethod === 'paypal'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span className="method-icon">🅿️</span>
                  <span className="method-label">PayPal</span>
                </label>
                <label className={`method-option ${paymentMethod === 'bank' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="method"
                    value="bank"
                    checked={paymentMethod === 'bank'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span className="method-icon">🏦</span>
                  <span className="method-label">Bank Transfer</span>
                </label>
              </div>

              {paymentMethod === 'card' && (
                <div className="card-details">
                  <div className="form-group">
                    <label>Card Number</label>
                    <input type="text" placeholder="1234 5678 9012 3456" />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Expiry Date</label>
                      <input type="text" placeholder="MM/YY" />
                    </div>
                    <div className="form-group">
                      <label>CVV</label>
                      <input type="text" placeholder="123" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Cardholder Name</label>
                    <input type="text" placeholder="John Doe" />
                  </div>
                </div>
              )}

              <div className="form-group">
                <label>Booking Date</label>
                <input
                  type="date"
                  value={bookingDetails.date}
                  onChange={(e) => setBookingDetails({...bookingDetails, date: e.target.value})}
                />
              </div>

              <div className="form-group">
                <label>Additional Notes</label>
                <textarea
                  value={bookingDetails.notes}
                  onChange={(e) => setBookingDetails({...bookingDetails, notes: e.target.value})}
                  placeholder="Any special requirements..."
                  rows="3"
                />
              </div>

              <div className="payment-actions">
                <button type="button" onClick={() => setShowPayment(false)} className="btn-secondary">
                  Back
                </button>
                <button type="submit" className="btn-primary btn-pay">
                  Pay ${currentService.price}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="hire-page">
      <div className="hire-header">
        <h1>Hire a Professional</h1>
        <p>Select a service to get started</p>
      </div>

      <div className="hire-services">
        <div className="service-selector">
          <label>Select Service:</label>
          <select
            value={selectedServiceId}
            onChange={(e) => setSelectedServiceId(e.target.value)}
          >
            <option value="">Choose a service...</option>
            {data.services.map(service => (
              <option key={service.id} value={service.id}>
                {service.name} - ${service.price} ({service.category})
              </option>
            ))}
          </select>
        </div>

        {currentService && (
          <div className="selected-service-card">
            <div className="service-info">
              <h2>{currentService.name}</h2>
              <span className="service-category">{currentService.category}</span>
              <p className="service-description">{currentService.description}</p>
              
              <div className="service-details">
                <div className="detail-item">
                  <span className="detail-label">Professional:</span>
                  <span className="detail-value">
                    {data.users.find(u => u.id === currentService.professionalId)?.name}
                  </span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Rating:</span>
                  <span className="detail-value">⭐ {currentService.rating > 0 ? currentService.rating : 'New'}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Jobs Completed:</span>
                  <span className="detail-value">{currentService.jobs}</span>
                </div>
              </div>
            </div>

            <div className="service-pricing">
              <div className="price-display">
                <span className="price-label">Total Price</span>
                <span className="price-amount">${currentService.price}</span>
              </div>
              
              <button onClick={handleBookService} className="btn-primary btn-book">
                Proceed to Payment
              </button>
            </div>
          </div>
        )}

        {!selectedServiceId && (
          <div className="select-prompt">
            <div className="prompt-icon">👆</div>
            <h3>Select a service above</h3>
            <p>Choose from our wide range of professional services</p>
          </div>
        )}
      </div>

      <div className="why-hire">
        <h2>Why Hire Through Service Hub?</h2>
        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="benefit-icon">🛡️</div>
            <h3>Secure Payments</h3>
            <p>Your payments are protected and processed securely</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">⭐</div>
            <h3>Verified Professionals</h3>
            <p>All professionals are verified and rated</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">💬</div>
            <h3>Easy Communication</h3>
            <p>Direct contact with service providers</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">📞</div>
            <h3>24/7 Support</h3>
            <p>Round-the-clock customer support</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hire;
