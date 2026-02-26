import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Services = () => {
  const { data } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [sortBy, setSortBy] = useState("rating");

  const filteredServices = data.services
    .filter(service => {
      const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           service.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "all" || service.category === selectedCategory;
      
      let matchesPrice = true;
      if (priceRange === "low") matchesPrice = service.price < 200;
      else if (priceRange === "medium") matchesPrice = service.price >= 200 && service.price < 500;
      else if (priceRange === "high") matchesPrice = service.price >= 500;
      
      return matchesSearch && matchesCategory && matchesPrice;
    })
    .sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "popular") return b.jobs - a.jobs;
      return 0;
    });

  return (
    <div className="services-page">
      <div className="services-header">
        <h1>Browse Services</h1>
        <p>Find the perfect professional for your needs</p>
      </div>

      <div className="services-filters">
        <div className="filter-group">
          <input
            type="text"
            placeholder="Search services..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <label>Category:</label>
          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Categories</option>
            {data.categories.map(cat => (
              <option key={cat.id} value={cat.name}>{cat.name}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Price:</label>
          <select 
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Prices</option>
            <option value="low">Under $200</option>
            <option value="medium">$200 - $500</option>
            <option value="high">$500+</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Sort by:</label>
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
          >
            <option value="rating">Highest Rated</option>
            <option value="popular">Most Popular</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="services-results">
        <p className="results-count">{filteredServices.length} services found</p>
        
        <div className="services-grid">
          {filteredServices.map(service => {
            const professional = data.users.find(u => u.id === service.professionalId);
            return (
              <div key={service.id} className="service-card detailed">
                <div className="service-header">
                  <div>
                    <h3>{service.name}</h3>
                    <span className="service-category">{service.category}</span>
                  </div>
                  <div className="service-rating">
                    <span className="rating-star">⭐</span>
                    <span>{service.rating > 0 ? service.rating : 'New'}</span>
                    <span className="rating-count">({service.jobs} jobs)</span>
                  </div>
                </div>
                
                <p className="service-description">{service.description}</p>
                
                <div className="service-professional-info">
                  <div className="professional-mini">
                    <div className="avatar-small">
                      {professional?.name?.charAt(0)}
                    </div>
                    <div>
                      <p className="professional-name">{professional?.name}</p>
                      <p className="professional-skills">{professional?.skills?.join(', ')}</p>
                    </div>
                  </div>
                </div>
                
                <div className="service-footer">
                  <div className="service-price">
                    <span className="price-amount">${service.price}</span>
                    <span className="price-type">per service</span>
                  </div>
                  <Link to={`/hire?service=${service.id}`} className="btn-hire">
                    Hire Now
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {filteredServices.length === 0 && (
          <div className="no-results">
            <div className="no-results-icon">🔍</div>
            <h3>No services found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Services;
