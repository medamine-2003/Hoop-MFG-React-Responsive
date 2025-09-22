import React, { useState, useEffect } from 'react';
import '../styles/Products.css';
import img1 from "../assets/proBasket.jpg"
import img2 from "../assets/collegeBasket.jpg"
import img3 from "../assets/streetBasket.jpg"
import img4 from "../assets/youthBasket.webp"

const products = [
  {
    id: 1,
    name: 'Pro Elite Series',
    price: 129.99,
    image: img1,
    description: 'Official game ball for professional leagues. Used by NBA champions and international FIBA competitions.',
    features: ['FIBA Approved', 'Premium Pebbled Composite', '12-Panel Configuration', 'Indoor/Outdoor'],
    category: 'Professional'
  },
  {
    id: 2,
    name: 'College Championship',
    price: 89.99,
    image: img2,
    description: 'NCAA tournament standard. Preferred by Division I programs nationwide.',
    features: ['NCAA Compliant', 'Butyl Rubber Bladder', 'Deep Channel Design', 'Official Weight & Size'],
    category: 'College'
  },
  {
    id: 3,
    name: 'Street Supreme',
    price: 49.99,
    image: img3,
    description: 'Built for outdoor warriors. All-weather performance that lasts.',
    features: ['Outdoor Durability', 'Heavy-Duty Composite', 'Reinforced Stitching', 'High-Impact Resistance'],
    category: 'Street'
  },
  {
    id: 4,
    name: 'Youth All-Star',
    price: 39.99,
    image: img4,
    description: 'Perfect for young athletes. Size-appropriate with professional quality.',
    features: ['Youth Sizing (27.5")', 'Soft Composite Cover', 'Official Grip Pattern', 'Lightweight Construction'],
    category: 'Youth'
  }
];

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredProduct, setHoveredProduct] = useState(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category.toLowerCase() === selectedCategory);

  return (
    <>
      {/* Header */}
      <section className={`products-header ${isVisible ? 'fade-in-down' : ''}`}>
        <div className="container">
          <h1 className="products-title">
            <i className="fas fa-basketball-ball"></i>
            Our Elite Collection
          </h1>
          <p className="products-subtitle">
            Engineered for champions at every level of competition
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="filters section">
        <div className="container">
          <div className="filter-tabs">
            <button 
              className={`filter-tab ${selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              All Products
            </button>
            <button 
              className={`filter-tab ${selectedCategory === 'professional' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('professional')}
            >
              <i className="fas fa-medal mr-1"></i>
              Professional
            </button>
            <button 
              className={`filter-tab ${selectedCategory === 'college' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('college')}
            >
              <i className="fas fa-graduation-cap mr-1"></i>
              College
            </button>
            <button 
              className={`filter-tab ${selectedCategory === 'street' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('street')}
            >
              <i className="fas fa-street-view mr-1"></i>
              Street
            </button>
            <button 
              className={`filter-tab ${selectedCategory === 'youth' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('youth')}
            >
              <i className="fas fa-child mr-1"></i>
              Youth
            </button>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="products-grid section">
        <div className="container">
          {filteredProducts.length === 0 ? (
            <div className="empty-state fade-in-up">
              <i className="fas fa-search"></i>
              <h3>No products found</h3>
              <p>Try adjusting your filters</p>
            </div>
          ) : (
            <div className="grid grid-2">
              {filteredProducts.map((product, index) => (
                <div 
                  key={product.id}
                  className={`product-card fade-in-up ${hoveredProduct === product.id ? 'hovered' : ''}`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onMouseEnter={() => setHoveredProduct(product.id)}
                  onMouseLeave={() => setHoveredProduct(null)}
                >
                  <div className="product-image">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      loading="lazy"
                    />
                    <div className="product-badge">
                      {product.category}
                    </div>
                    <div className="product-overlay">
                      <div className="product-actions">
                        <button className="action-btn wishlist">
                          <i className="far fa-heart"></i>
                        </button>
                        <button className="action-btn cart">
                          <i className="fas fa-shopping-cart"></i>
                        </button>
                        <button className="action-btn view">
                          <i className="fas fa-eye"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-description">{product.description}</p>
                    
                    <div className="product-features">
                      {product.features.slice(0, 2).map((feature, idx) => (
                        <div key={idx} className="feature-item">
                          <i className="fas fa-check-circle text-accent"></i>
                          <span>{feature}</span>
                        </div>
                      ))}
                      {product.features.length > 2 && (
                        <div className="feature-item more">
                          +{product.features.length - 2} more features
                        </div>
                      )}
                    </div>

                    <div className="product-footer">
                      <div className="product-price">
                        <span className="price">${product.price}</span>
                        {product.originalPrice && (
                          <span className="original-price">${product.originalPrice}</span>
                        )}
                      </div>
                      <button className="btn btn-primary add-to-cart">
                        <i className="fas fa-plus mr-2"></i>
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features Comparison */}
      <section className="comparison section">
        <div className="container">
          <div className="text-center mb-12 fade-in-up">
            <h2 className="section-title">Compare Our Technology</h2>
            <p className="section-subtitle">
              Every Hoops basketball is built with championship-level engineering
            </p>
          </div>
          
          <div className="comparison-table fade-in-up">
            <table>
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Pro Elite</th>
                  <th>College</th>
                  <th>Street</th>
                  <th>Youth</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Material</td>
                  <td>Premium Composite</td>
                  <td>Performance Leather</td>
                  <td>Outdoor Synthetic</td>
                  <td>Youth Composite</td>
                </tr>
                <tr className="highlight">
                  <td>Grip Technology</td>
                  <td><i className="fas fa-check text-accent"></i></td>
                  <td><i className="fas fa-check text-accent"></i></td>
                  <td><i className="fas fa-check text-accent"></i></td>
                  <td><i className="fas fa-check text-accent"></i></td>
                </tr>
                <tr>
                  <td>Durability Rating</td>
                  <td>10/10</td>
                  <td>9/10</td>
                  <td>8/10</td>
                  <td>7/10</td>
                </tr>
                <tr>
                  <td>Warranty</td>
                  <td>5 Years</td>
                  <td>3 Years</td>
                  <td>2 Years</td>
                  <td>2 Years</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
};

export default Products;