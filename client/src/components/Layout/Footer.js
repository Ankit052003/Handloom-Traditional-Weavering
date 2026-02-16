import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-quote">
          <h2>Dedicated to support the artisans and weavers</h2>
        </div>
        <div className="footer-content footer-grid">
          <div className="footer-section">
            <h3>HANDLOOM SAREES</h3>
            <ul className="footer-list">
              <li>Sambalpuri Cotton Saree</li>
              <li>Bomkai Cotton Saree</li>
              <li>Kotpad Cotton Saree</li>
              <li>Nuapatna Cotton Saree</li>
              <li>Kargil Cotton Saree</li>
              <li>Badabag Cotton Saree</li>
              <li>More [+..]</li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>HANDICRAFTS</h3>
            <ul className="footer-list">
              <li>Applique Work</li>
              <li>Bamboo Crafts</li>
              <li>Dhokra Casting</li>
              <li>Jute Work</li>
              <li>Patta & Tussar Paintings</li>
              <li>Palm Leaf Paintings</li>
              <li>Photo Frame</li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>ABOUT UTKALIKA</h3>
            <ul className="footer-list">
              <li>Our Story</li>
              <li>News</li>
              <li>Events</li>
              <li>Corporate Gift</li>
              <li>Contact us</li>
              <li>FAQ's</li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>USEFUL LINKS</h3>
            <ul className="footer-list">
              <li>Login/Register</li>
              <li>Terms and Conditions</li>
              <li>Bulk Order Policy</li>
              <li>Return/Replacement Policy</li>
              <li>Refund and Cancellation Policy</li>
              <li>Shipping Policy</li>
              <li>Track Order</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
