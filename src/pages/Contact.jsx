import React, { useState } from 'react';
import ContactForm from '../components/ContactForm';
import '../styles/Contact.css';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true);
    }, 1500);
  };

  return (
    <>
      {/* Header */}
      <section className="contact-header">
        <div className="container">
          <h1 className="contact-title">
            <i className="fas fa-headset"></i>
            Get In Touch
          </h1>
          <p className="contact-subtitle">
            We're here to help you find the perfect basketball for your game
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="contact-main section">
        <div className="container">
          <div className="grid grid-2">
            {/* Contact Form */}
            <div className="contact-form-section">
              <h2 className="section-title fade-in-up">Send Us a Message</h2>
              <p className="section-subtitle fade-in-up">
                Have questions about our products, sizing, or need expert recommendations?
                Our team responds within 24 hours.
              </p>
              
              {submitted ? (
                <div className="success-message fade-in-up">
                  <i className="fas fa-check-circle success-icon"></i>
                  <h3>Message Sent Successfully!</h3>
                  <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
                  <button 
                    className="btn btn-primary mt-4"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <ContactForm onSubmit={handleFormSubmit} />
              )}
            </div>

            {/* Contact Info */}
            <div className="contact-info-section fade-in-up">
              <h2 className="section-title">Contact Information</h2>
              
              <div className="contact-details">
                <div className="contact-item">
                  <div className="contact-icon">
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div className="contact-content">
                    <h3 className="contact-label">Headquarters</h3>
                    <p className="contact-text">
                      123 Championship Drive<br />
                      Hoop City, CA 90210
                    </p>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon">
                    <i className="fas fa-phone-alt"></i>
                  </div>
                  <div className="contact-content">
                    <h3 className="contact-label">Phone</h3>
                    <div className="contact-text">
                      <a href="tel:+1800555BALL" className="phone-link">
                        (800) 555-BALL
                      </a>
                      <br />
                      <span className="hours">Mon-Fri: 9AM-6PM PST</span>
                    </div>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div className="contact-content">
                    <h3 className="contact-label">Email</h3>
                    <div className="contact-text">
                      <a href="mailto:info@hoopsmfg.com" className="email-link">
                        info@hoopsmfg.com
                      </a>
                      <br />
                      <a href="mailto:sales@hoopsmfg.com" className="email-link">
                        sales@hoopsmfg.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon">
                    <i className="fas fa-clock"></i>
                  </div>
                  <div className="contact-content">
                    <h3 className="contact-label">Business Hours</h3>
                    <p className="contact-text">
                      Monday - Friday: 9:00 AM - 6:00 PM PST<br />
                      Saturday: 10:00 AM - 4:00 PM PST<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="social-section">
                <h3 className="social-title">Follow Our Journey</h3>
                <div className="social-links">
                  <a href="#" className="social-link facebook" aria-label="Facebook">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a href="#" className="social-link twitter" aria-label="Twitter">
                    <i className="fab fa-twitter"></i>
                  </a>
                  <a href="#" className="social-link instagram" aria-label="Instagram">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a href="#" className="social-link youtube" aria-label="YouTube">
                    <i className="fab fa-youtube"></i>
                  </a>
                  <a href="#" className="social-link tiktok" aria-label="TikTok">
                    <i className="fab fa-tiktok"></i>
                  </a>
                </div>
                <p className="social-text">
                  Follow us for behind-the-scenes looks at our manufacturing process 
                  and athlete testimonials.
                </p>
              </div>

              {/* Quick Links */}
              <div className="quick-links">
                <h3 className="quick-title">Quick Links</h3>
                <ul className="quick-list">
                  <li><a href="/products" className="quick-link">Product Catalog</a></li>
                  <li><a href="#" className="quick-link">Sizing Guide</a></li>
                  <li><a href="#" className="quick-link">Warranty Info</a></li>
                  <li><a href="#" className="quick-link">Returns Policy</a></li>
                  <li><a href="#" className="quick-link">Bulk Orders</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq section">
        <div className="container">
          <div className="text-center mb-12 fade-in-up">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">
              Find answers to common questions about our products and services
            </p>
          </div>
          
          <div className="faq-grid fade-in-up">
            <div className="faq-item">
              <div className="faq-question">
                <h3>What sizes do you offer?</h3>
                <i className="fas fa-chevron-down"></i>
              </div>
              <div className="faq-answer">
                <p>We offer basketballs in all standard sizes: Size 7 (29.5") for men, Size 6 (28.5") for women, Size 5 (27.5") for youth, and smaller sizes for younger players.</p>
              </div>
            </div>

            <div className="faq-item">
              <div className="faq-question">
                <h3>Are your basketballs FIBA approved?</h3>
                <i className="fas fa-chevron-down"></i>
              </div>
              <div className="faq-answer">
                <p>Yes! Our Pro Elite series is FIBA approved and meets all international competition standards. The College series meets NCAA specifications.</p>
              </div>
            </div>

            <div className="faq-item">
              <div className="faq-question">
                <h3>What's your return policy?</h3>
                <i className="fas fa-chevron-down"></i>
              </div>
              <div className="faq-answer">
                <p>We offer a 30-day satisfaction guarantee. If you're not completely satisfied, return it in new condition for a full refund.</p>
              </div>
            </div>

            <div className="faq-item">
              <div className="faq-question">
                <h3>Do you offer bulk discounts?</h3>
                <i className="fas fa-chevron-down"></i>
              </div>
              <div className="faq-answer">
                <p>Absolutely! We offer volume discounts for teams, schools, and organizations. Contact our sales team for custom quotes on orders of 10+ units.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;