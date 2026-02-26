import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Home = () => {
  const { user, data } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredServices = data.services.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || service.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredProfessionals = data.users.filter(u => u.role === 'professional' && u.verified);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Find the Right Professional for Any Job</h1>
          <p>Connect with skilled professionals in your area for quality services</p>
          
          <div className="search-box">
            <input
              type="text"
              placeholder="What service do you need?"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="all">All Categories</option>
              {data.categories.map(cat => (
                <option key={cat.id} value={cat.name}>{cat.name}</option>
              ))}
            </select>
            <Link to="/services" className="btn-search">Search</Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <h2>Browse by Category</h2>
        <div className="categories-grid">
          {data.categories.map(cat => (
            <Link 
              to={`/services?category=${cat.name}`} 
              key={cat.id} 
              className="category-card"
            >
              <div className="category-icon">
                {cat.name === 'Technology' && '💻'}
                {cat.name === 'Home Repair' && '🏠'}
                {cat.name === 'Cleaning' && '🧹'}
                {cat.name === 'Beauty' && '💄'}
                {cat.name === 'Education' && '📚'}
              </div>
              <h3>{cat.name}</h3>
              <p>{cat.count} services</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Services */}
      <section className="services-section">
        <h2>Featured Services</h2>
        <div className="services-grid">
          {filteredServices.slice(0, 6).map(service => (
            <div key={service.id} className="service-card">
              <div className="service-header">
                <h3>{service.name}</h3>
                <span className="service-category">{service.category}</span>
              </div>
              <p className="service-description">{service.description}</p>
              <div className="service-meta">
                <span className="service-professional">
                  👤 {data.users.find(u => u.id === service.professionalId)?.name}
                </span>
                <span className="service-rating">
                  ⭐ {service.rating > 0 ? service.rating : 'New'}
                </span>
              </div>
              <div className="service-footer">
                <span className="service-price">${service.price}</span>
                <Link to={`/hire?service=${service.id}`} className="btn-hire">
                  Hire Now
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="section-cta">
          <Link to="/services" className="btn-view-all">
            View All Services
          </Link>
        </div>
      </section>

      {/* Featured Professionals */}
      <section className="professionals-section">
        <h2>Top Rated Professionals</h2>
        <div className="professionals-grid">
          {featuredProfessionals.slice(0, 4).map(pro => {
            const proServices = data.services.filter(s => s.professionalId === pro.id);
            const avgRating = proServices.length > 0 
              ? proServices.reduce((s, svc) => s + svc.rating, 0) / proServices.length 
              : 0;
            
            return (
              <div key={pro.id} className="professional-card">
                <div className="professional-avatar">
                  {pro.name.charAt(0)}
                </div>
                <h3>{pro.name}</h3>
                <p className="professional-skills">{pro.skills?.join(', ')}</p>
                <div className="professional-meta">
                  <span>💰 ${pro.hourlyRate}/hr</span>
                  <span>⭐ {avgRating > 0 ? avgRating.toFixed(1) : 'New'}</span>
                </div>
                <Link to={`/services?professional=${pro.id}`} className="btn-profile">
                  View Profile
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps-grid">
          <div className="step-card">
            <div className="step-number">1</div>
            <h3>Search</h3>
            <p>Browse through thousands of professionals and services</p>
          </div>
          <div className="step-card">
            <div className="step-number">2</div>
            <h3>Compare</h3>
            <p>Check reviews, ratings, and prices to find the best fit</p>
          </div>
          <div className="step-card">
            <div className="step-number">3</div>
            <h3>Hire</h3>
            <p>Connect with the professional and hire for your job</p>
          </div>
          <div className="step-card">
            <div className="step-number">4</div>
            <h3>Review</h3>
            <p>Complete the job and share your experience</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Are You a Professional?</h2>
          <p>Join our platform and start getting clients today!</p>
          {user ? (
            user.role === 'professional' ? (
              <Link to="/professional" className="btn-cta">Go to Dashboard</Link>
            ) : (
              <Link to="/register" className="btn-cta">Register as Professional</Link>
            )
          ) : (
            <Link to="/register" className="btn-cta">Get Started</Link>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
