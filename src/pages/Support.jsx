import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

const Support = () => {
  const { user, data, updateData } = useAuth();
  const [activeTab, setActiveTab] = useState('tickets');
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [replyMessage, setReplyMessage] = useState("");
  const [showAddFaq, setShowAddFaq] = useState(false);
  const [newFaq, setNewFaq] = useState({ question: '', answer: '', category: 'General' });

  const openTickets = data.tickets.filter(t => t.status === 'open');
  const resolvedTickets = data.tickets.filter(t => t.status === 'resolved');

  const handleResolveTicket = (id) => {
    const updated = data.tickets.map(t => 
      t.id === id ? { ...t, status: 'resolved' } : t
    );
    updateData('tickets', updated);
  };

  const handleSendReply = (ticketId) => {
    if (replyMessage.trim()) {
      alert(`Reply sent to ticket #${ticketId}: ${replyMessage}`);
      setReplyMessage("");
      setSelectedTicket(null);
      handleResolveTicket(ticketId);
    }
  };

  const handleAddFaq = () => {
    if (newFaq.question && newFaq.answer) {
      const faq = {
        id: data.faqs.length + 1,
        question: newFaq.question,
        answer: newFaq.answer,
        category: newFaq.category
      };
      updateData('faqs', [...data.faqs, faq]);
      setNewFaq({ question: '', answer: '', category: 'General' });
      setShowAddFaq(false);
    }
  };

  const handleDeleteFaq = (id) => {
    const updated = data.faqs.filter(f => f.id !== id);
    updateData('faqs', updated);
  };

  const supportStats = {
    totalTickets: data.tickets.length,
    openTickets: openTickets.length,
    resolvedToday: resolvedTickets.length,
    avgResponseTime: '2 hours'
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-sidebar">
        <div className="sidebar-header">
          <h3>Support Panel</h3>
          <p>Welcome, {user?.name}</p>
        </div>
        <ul className="sidebar-menu">
          <li 
            className={activeTab === 'tickets' ? 'active' : ''} 
            onClick={() => setActiveTab('tickets')}
          >
            🎫 Tickets
            {openTickets.length > 0 && (
              <span className="notification-badge">{openTickets.length}</span>
            )}
          </li>
          <li 
            className={activeTab === 'resolved' ? 'active' : ''} 
            onClick={() => setActiveTab('resolved')}
          >
            ✅ Resolved
          </li>
          <li 
            className={activeTab === 'faqs' ? 'active' : ''} 
            onClick={() => setActiveTab('faqs')}
          >
            📚 FAQs
          </li>
          <li 
            className={activeTab === 'statistics' ? 'active' : ''} 
            onClick={() => setActiveTab('statistics')}
          >
            📊 Statistics
          </li>
        </ul>
      </div>

      <div className="dashboard-content">
        {activeTab === 'tickets' && (
          <div className="dashboard-section">
            <h2>Support Tickets</h2>

            <div className="stats-grid">
              <div className="stat-card stat-primary">
                <div className="stat-icon">📋</div>
                <div className="stat-info">
                  <h3>{supportStats.totalTickets}</h3>
                  <p>Total Tickets</p>
                </div>
              </div>
              <div className="stat-card stat-danger">
                <div className="stat-icon">⏳</div>
                <div className="stat-info">
                  <h3>{supportStats.openTickets}</h3>
                  <p>Open Tickets</p>
                </div>
              </div>
              <div className="stat-card stat-success">
                <div className="stat-icon">✅</div>
                <div className="stat-info">
                  <h3>{supportStats.resolvedToday}</h3>
                  <p>Resolved</p>
                </div>
              </div>
              <div className="stat-card stat-info">
                <div className="stat-icon">⏰</div>
                <div className="stat-info">
                  <h3>{supportStats.avgResponseTime}</h3>
                  <p>Avg Response</p>
                </div>
              </div>
            </div>

            <h3>Open Tickets</h3>
            {openTickets.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🎉</div>
                <h4>All caught up!</h4>
                <p>No open tickets at the moment</p>
              </div>
            ) : (
              <div className="tickets-list">
                {openTickets.map(ticket => (
                  <div key={ticket.id} className="ticket-card">
                    <div className="ticket-header">
                      <div className="ticket-id">#{ticket.id}</div>
                      <span className="ticket-status open">Open</span>
                    </div>
                    <div className="ticket-subject">
                      <h4>{ticket.subject}</h4>
                      <p className="ticket-user">From: User #{ticket.userId}</p>
                    </div>
                    <p className="ticket-message">{ticket.message}</p>
                    <div className="ticket-footer">
                      <span className="ticket-date">{ticket.createdAt}</span>
                      <div className="ticket-actions">
                        <button 
                          onClick={() => setSelectedTicket(ticket.id)}
                          className="btn-primary"
                        >
                          Reply
                        </button>
                        <button 
                          onClick={() => handleResolveTicket(ticket.id)}
                          className="btn-success"
                        >
                          Resolve
                        </button>
                      </div>
                    </div>

                    {selectedTicket === ticket.id && (
                      <div className="reply-form">
                        <textarea
                          value={replyMessage}
                          onChange={(e) => setReplyMessage(e.target.value)}
                          placeholder="Type your reply..."
                          rows="3"
                        />
                        <div className="reply-actions">
                          <button 
                            onClick={() => handleSendReply(ticket.id)}
                            className="btn-success"
                          >
                            Send Reply
                          </button>
                          <button 
                            onClick={() => setSelectedTicket(null)}
                            className="btn-secondary"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'resolved' && (
          <div className="dashboard-section">
            <h2>Resolved Tickets</h2>

            {resolvedTickets.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📭</div>
                <h4>No resolved tickets</h4>
                <p>Resolved tickets will appear here</p>
              </div>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>User</th>
                    <th>Subject</th>
                    <th>Message</th>
                    <th>Resolved Date</th>
                  </tr>
                </thead>
                <tbody>
                  {resolvedTickets.map(ticket => (
                    <tr key={ticket.id}>
                      <td>#{ticket.id}</td>
                      <td>User #{ticket.userId}</td>
                      <td>{ticket.subject}</td>
                      <td className="message-cell">{ticket.message}</td>
                      <td>{ticket.createdAt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {activeTab === 'faqs' && (
          <div className="dashboard-section">
            <div className="section-header">
              <h2>FAQ Management</h2>
              <button 
                onClick={() => setShowAddFaq(!showAddFaq)}
                className="btn-primary"
              >
                {showAddFaq ? 'Cancel' : '+ Add FAQ'}
              </button>
            </div>

            {showAddFaq && (
              <div className="add-faq-form">
                <h3>Add New FAQ</h3>
                <div className="form-group">
                  <label>Question</label>
                  <input
                    type="text"
                    value={newFaq.question}
                    onChange={(e) => setNewFaq({...newFaq, question: e.target.value})}
                    placeholder="Enter question"
                  />
                </div>
                <div className="form-group">
                  <label>Answer</label>
                  <textarea
                    value={newFaq.answer}
                    onChange={(e) => setNewFaq({...newFaq, answer: e.target.value})}
                    placeholder="Enter answer"
                    rows="3"
                  />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select
                    value={newFaq.category}
                    onChange={(e) => setNewFaq({...newFaq, category: e.target.value})}
                  >
                    <option value="General">General</option>
                    <option value="Payment">Payment</option>
                    <option value="Service">Service</option>
                    <option value="Account">Account</option>
                    <option value="Technical">Technical</option>
                  </select>
                </div>
                <button onClick={handleAddFaq} className="btn-success">
                  Add FAQ
                </button>
              </div>
            )}

            <div className="faq-categories">
              {['General', 'Payment', 'Service', 'Account', 'Technical'].map(category => (
                <div key={category} className="faq-category">
                  <h3>{category}</h3>
                  <div className="faq-list">
                    {data.faqs.filter(f => f.category === category).map(faq => (
                      <div key={faq.id} className="faq-item">
                        <div className="faq-content">
                          <h4>{faq.question}</h4>
                          <p>{faq.answer}</p>
                        </div>
                        <button 
                          onClick={() => handleDeleteFaq(faq.id)}
                          className="btn-danger btn-sm"
                        >
                          Delete
                        </button>
                      </div>
                    ))}
                    {data.faqs.filter(f => f.category === category).length === 0 && (
                      <p className="empty-message">No FAQs in this category</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'statistics' && (
          <div className="dashboard-section">
            <h2>Support Statistics</h2>

            <div className="stats-grid">
              <div className="stat-card stat-primary">
                <div className="stat-icon">📊</div>
                <div className="stat-info">
                  <h3>{supportStats.totalTickets}</h3>
                  <p>Total Tickets</p>
                </div>
              </div>
              <div className="stat-card stat-success">
                <div className="stat-icon">✅</div>
                <div className="stat-info">
                  <h3>{Math.round((resolvedTickets.length / supportStats.totalTickets) * 100) || 0}%</h3>
                  <p>Resolution Rate</p>
                </div>
              </div>
              <div className="stat-card stat-warning">
                <div className="stat-icon">⏰</div>
                <div className="stat-info">
                  <h3>{supportStats.avgResponseTime}</h3>
                  <p>Avg Response Time</p>
                </div>
              </div>
              <div className="stat-card stat-info">
                <div className="stat-icon">📚</div>
                <div className="stat-info">
                  <h3>{data.faqs.length}</h3>
                  <p>FAQs Available</p>
                </div>
              </div>
            </div>

            <div className="charts-section">
              <div className="chart-card">
                <h3>Ticket Status Distribution</h3>
                <div className="pie-chart">
                  <div className="pie-segment open" style={{ '--percent': `${(openTickets.length / supportStats.totalTickets) * 100}%` }}></div>
                  <div className="pie-segment resolved" style={{ '--percent': `${(resolvedTickets.length / supportStats.totalTickets) * 100}%` }}></div>
                </div>
                <div className="chart-legend">
                  <div className="legend-item">
                    <span className="legend-color open"></span>
                    <span>Open ({openTickets.length})</span>
                  </div>
                  <div className="legend-item">
                    <span className="legend-color resolved"></span>
                    <span>Resolved ({resolvedTickets.length})</span>
                  </div>
                </div>
              </div>

              <div className="chart-card">
                <h3>Recent Activity</h3>
                <div className="activity-list">
                  {data.tickets.slice(0, 5).map(ticket => (
                    <div key={ticket.id} className="activity-item">
                      <span className={`activity-status ${ticket.status}`}></span>
                      <div className="activity-details">
                        <p className="activity-subject">{ticket.subject}</p>
                        <p className="activity-date">{ticket.createdAt}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Support;
