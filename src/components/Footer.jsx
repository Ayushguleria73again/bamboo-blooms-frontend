import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer id="contact" className="section footer">
      <p style={{ fontSize: '1.1rem', fontWeight: 600 }}>Contact Us</p>
      <p>Email: info@Your Name.com | Phone: +91 12345-67890</p>
      <div>
        <a href="#">Instagram</a> |
        <a href="#">Facebook</a> |
        <a href="#">TripAdvisor</a>
      </div>
      <p style={{ marginTop: '1rem', fontSize: '0.9rem' }}>
        &copy; 2025 Ayush. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
