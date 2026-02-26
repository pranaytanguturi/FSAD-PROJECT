import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

// Mock users for demo purposes
const MOCK_USERS = [
  { id: 1, name: 'Admin User', email: 'admin@servicehub.com', password: 'admin123', role: 'admin' },
  { id: 2, name: 'John Professional', email: 'john@pro.com', password: 'pro123', role: 'professional', verified: true },
  { id: 3, name: 'Jane Support', email: 'support@servicehub.com', password: 'support123', role: 'support' },
  { id: 4, name: 'Regular User', email: 'user@email.com', password: 'user123', role: 'user' },
];

// Mock data for the platform
const INITIAL_DATA = {
  users: [
    { id: 1, name: 'Admin User', email: 'admin@servicehub.com', role: 'admin', createdAt: '2024-01-01' },
    { id: 2, name: 'John Professional', email: 'john@pro.com', role: 'professional', verified: true, skills: ['Web Design', 'React'], hourlyRate: 50, createdAt: '2024-01-15' },
    { id: 3, name: 'Jane Support', email: 'support@servicehub.com', role: 'support', createdAt: '2024-01-10' },
    { id: 4, name: 'Alice User', email: 'alice@email.com', role: 'user', createdAt: '2024-02-01' },
    { id: 5, name: 'Bob User', email: 'bob@email.com', role: 'user', createdAt: '2024-02-15' },
    { id: 6, name: 'Mike Professional', email: 'mike@pro.com', role: 'professional', verified: true, skills: ['Plumbing'], hourlyRate: 45, createdAt: '2024-02-20' },
    { id: 7, name: 'Sarah Professional', email: 'sarah@pro.com', role: 'professional', verified: false, skills: ['Electrical'], hourlyRate: 55, createdAt: '2024-03-01' },
  ],
  services: [
    { id: 1, professionalId: 2, name: 'Web Design', category: 'Technology', description: 'Professional web design services', price: 500, rating: 4.8, jobs: 25 },
    { id: 2, professionalId: 2, name: 'React Development', category: 'Technology', description: 'React.js frontend development', price: 800, rating: 4.9, jobs: 18 },
    { id: 3, professionalId: 6, name: 'Plumbing Services', category: 'Home Repair', description: 'Professional plumbing repairs', price: 150, rating: 4.5, jobs: 40 },
    { id: 4, professionalId: 7, name: 'Electrical Work', category: 'Home Repair', description: 'Licensed electrical services', price: 200, rating: 0, jobs: 0 },
  ],
  categories: [
    { id: 1, name: 'Technology', count: 5 },
    { id: 2, name: 'Home Repair', count: 8 },
    { id: 3, name: 'Cleaning', count: 12 },
    { id: 4, name: 'Beauty', count: 6 },
    { id: 5, name: 'Education', count: 4 },
  ],
  bookings: [
    { id: 1, userId: 4, serviceId: 1, professionalId: 2, status: 'completed', amount: 500, date: '2024-03-01' },
    { id: 2, userId: 4, serviceId: 2, professionalId: 2, status: 'completed', amount: 800, date: '2024-03-05' },
    { id: 3, userId: 5, serviceId: 3, professionalId: 6, status: 'pending', amount: 150, date: '2024-03-10' },
  ],
  tickets: [
    { id: 1, userId: 4, subject: 'Payment Issue', message: 'My payment failed', status: 'open', createdAt: '2024-03-08' },
    { id: 2, userId: 5, subject: 'Service Complaint', message: 'Professional was late', status: 'resolved', createdAt: '2024-03-05' },
  ],
  reviews: [
    { id: 1, userId: 4, professionalId: 2, serviceId: 1, rating: 5, comment: 'Excellent work!', date: '2024-03-02' },
    { id: 2, userId: 5, professionalId: 2, serviceId: 2, rating: 4, comment: 'Great React developer', date: '2024-03-06' },
  ],
  payments: [
    { id: 1, bookingId: 1, amount: 500, method: 'card', status: 'completed', date: '2024-03-01' },
    { id: 2, bookingId: 2, amount: 800, method: 'paypal', status: 'completed', date: '2024-03-05' },
    { id: 3, bookingId: 3, amount: 150, method: 'card', status: 'pending', date: '2024-03-10' },
  ],
  faqs: [
    { id: 1, question: 'How do I hire a professional?', answer: 'Search for services and click hire.', category: 'General' },
    { id: 2, question: 'How do I become a professional?', answer: 'Register and select professional role.', category: 'General' },
  ],
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(INITIAL_DATA);

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('serviceHubUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const foundUser = MOCK_USERS.find(u => u.email === email && u.password === password);
    if (foundUser) {
      const userData = { ...foundUser };
      delete userData.password;
      setUser(userData);
      localStorage.setItem('serviceHubUser', JSON.stringify(userData));
      return { success: true, user: userData };
    }
    return { success: false, message: 'Invalid email or password' };
  };

  const register = (name, email, password, role) => {
    const exists = MOCK_USERS.find(u => u.email === email);
    if (exists) {
      return { success: false, message: 'Email already exists' };
    }
    
    const newUser = {
      id: MOCK_USERS.length + 1,
      name,
      email,
      password,
      role,
      verified: role === 'professional' ? false : true,
    };
    
    MOCK_USERS.push(newUser);
    
    const userData = { ...newUser };
    delete userData.password;
    setUser(userData);
    localStorage.setItem('serviceHubUser', JSON.stringify(userData));
    
    // Add to data
    setData(prev => ({
      ...prev,
      users: [...prev.users, { id: newUser.id, name, email, role, createdAt: new Date().toISOString().split('T')[0] }]
    }));
    
    return { success: true, user: userData };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('serviceHubUser');
  };

  const updateData = (key, newData) => {
    setData(prev => ({
      ...prev,
      [key]: newData
    }));
  };

  const getStats = () => {
    const totalUsers = data.users.length;
    const totalProfessionals = data.users.filter(u => u.role === 'professional').length;
    const verifiedProfessionals = data.users.filter(u => u.role === 'professional' && u.verified).length;
    const totalRevenue = data.payments.filter(p => p.status === 'completed').reduce((sum, p) => sum + p.amount, 0);
    const totalBookings = data.bookings.length;
    const completedBookings = data.bookings.filter(b => b.status === 'completed').length;
    const openTickets = data.tickets.filter(t => t.status === 'open').length;
    
    return {
      totalUsers,
      totalProfessionals,
      verifiedProfessionals,
      totalRevenue,
      totalBookings,
      completedBookings,
      openTickets,
    };
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      loading, 
      login, 
      logout, 
      register, 
      data, 
      updateData,
      getStats 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
