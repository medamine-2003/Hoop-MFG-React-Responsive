import React from "react";
import { Link } from "react-router-dom";
import "../styles/globals.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Brand Section */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <i className="fas fa-basketball-ball"></i>
              <span>Hoops MFG</span>
            </Link>
            <p className="footer-description">
              Crafting championship basketballs since 1998. Engineered for elite
              performance, built for champions.
            </p>
            <div className="footer-social">
              <a
                href="#"
                className="social-link footer-social-link"
                aria-label="Facebook"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a
                href="#"
                className="social-link footer-social-link"
                aria-label="Twitter"
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a
                href="#"
                className="social-link footer-social-link"
                aria-label="Instagram"
              >
                <i className="fab fa-instagram"></i>
              </a>
              <a
                href="#"
                className="social-link footer-social-link"
                aria-label="LinkedIn"
              >
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h3 className="footer-section-title">Quick Links</h3>
            <ul className="footer-links">
              <li>
                <Link to="/products" className="footer-link">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/products" className="footer-link">
                  Pro Elite Series
                </Link>
              </li>
              <li>
                <Link to="/products" className="footer-link">
                  College Collection
                </Link>
              </li>
              <li>
                <Link to="/products" className="footer-link">
                  Street Series
                </Link>
              </li>
              <li>
                <Link to="/contact" className="footer-link">
                  Youth Line
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="footer-section">
            <h3 className="footer-section-title">Company</h3>
            <ul className="footer-links">
              <li>
                <Link to="/about" className="footer-link">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="footer-link">
                  Contact
                </Link>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Press
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Sustainability
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="footer-section">
            <h3 className="footer-section-title">Support</h3>
            <ul className="footer-links">
              <li>
                <a href="#" className="footer-link">
                  Sizing Guide
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Warranty
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Shipping
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Returns
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="footer-copyright">
              &copy; 2025 Hoops Manufacturing Co. All rights reserved.
            </p>
            <div className="footer-legal">
              <a href="#" className="legal-link">
                Privacy Policy
              </a>
              <span className="separator">|</span>
              <a href="#" className="legal-link">
                Terms of Service
              </a>
              <span className="separator">|</span>
              <a href="#" className="legal-link">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
