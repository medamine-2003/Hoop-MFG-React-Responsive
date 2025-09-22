import React, { useEffect, useState } from 'react';
import '../styles/Home.css';

const Home = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className={`hero ${isVisible ? 'fade-in-down' : ''}`}>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Premium <span className="hero-highlight">Basketballs</span>
            </h1>
            <p className="hero-subtitle">
              Crafted for champions. Engineered for excellence. 
              <br />
              Every bounce tells a story of precision and power.
            </p>
            <div className="hero-buttons">
              <a href="/products" className="btn btn-primary hero-btn">
                <i className="fas fa-basketball-ball mr-2"></i>
                Explore Collection
              </a>
              <a href="/contact" className="btn btn-outline hero-btn">
                <i className="fas fa-play mr-2"></i>
                Watch Our Process
              </a>
            </div>
          </div>
          <div className="hero-image">
            <div className="basketball float-animation"></div>
            <div className="basketball-shadow"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features section">
        <div className="container">
          <div className="text-center mb-12 fade-in-up">
            <h2 className="section-title">Why Elite Athletes Choose Hoops</h2>
            <p className="section-subtitle">
              Experience the difference that professional-grade equipment makes
            </p>
          </div>
          
          <div className="grid grid-3">
            <div className="feature-card fade-in-up" style={{ animationDelay: '0.1s' }}>
              <div className="feature-icon">
                <i className="fas fa-medal"></i>
              </div>
              <h3 className="feature-title">Proven Performance</h3>
              <p className="feature-text">
                Trusted by NBA champions, Olympic gold medalists, 
                and college All-Americans. Our balls meet the highest 
                standards of professional play.
              </p>
            </div>

            <div className="feature-card fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="feature-icon">
                <i className="fas fa-microchip"></i>
              </div>
              <h3 className="feature-title">Advanced Engineering</h3>
              <p className="feature-text">
                Patented multi-layer construction with precision-balanced 
                core technology ensures consistent bounce and grip in 
                all conditions.
              </p>
            </div>

            <div className="feature-card fade-in-up" style={{ animationDelay: '0.3s' }}>
              <div className="feature-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3 className="feature-title">Unmatched Durability</h3>
              <p className="feature-text">
                Engineered to withstand 10,000+ hours of intense gameplay. 
                Premium synthetic leather maintains shape and performance 
                season after season.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats section">
        <div className="container">
          <div className="grid grid-4">
            <div className="stat-item fade-in-up">
              <div className="stat-number">500+</div>
              <div className="stat-label">Professional Teams</div>
            </div>
            <div className="stat-item fade-in-up" style={{ animationDelay: '0.1s' }}>
              <div className="stat-number">10K+</div>
              <div className="stat-label">Hours Tested</div>
            </div>
            <div className="stat-item fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="stat-number">50+</div>
              <div className="stat-label">Countries Served</div>
            </div>
            <div className="stat-item fade-in-up" style={{ animationDelay: '0.3s' }}>
              <div className="stat-number">5</div>
              <div className="stat-label">Years Warranty</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta section">
        <div className="container">
          <div className="cta-content fade-in-up">
            <h2 className="cta-title">
              Ready to Elevate Your Game?
            </h2>
            <p className="cta-text">
              Join thousands of athletes who trust Hoops Manufacturing 
              for their most important equipment.
            </p>
            <div className="cta-buttons">
              <a href="/products" className="btn btn-secondary">
                <i className="fas fa-shopping-basket mr-2"></i>
                Shop Now
              </a>
              <a href="/contact" className="btn btn-outline">
                <i className="fas fa-headset mr-2"></i>
                Get Expert Advice
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;