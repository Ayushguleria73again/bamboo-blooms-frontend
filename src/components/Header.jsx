import React, { useState } from 'react';
import './Header.css';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(prev => !prev);
  };

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setMenuOpen(false);
    const targetElement = document.querySelector(`#${targetId}`);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="header">
      <h1 className="logo">Logo</h1>
      
      <div className="nav-container">
        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#hero" onClick={(e) => handleNavClick(e, 'hero')}>Home</a>
          <a href="#booking" onClick={(e) => handleNavClick(e, 'booking')}>Rooms</a>
          <a href="#restaurant" onClick={(e) => handleNavClick(e, 'restaurant')}>Restaurant</a>
          <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')}>Contact</a>
        </nav>
      </div>
      <button className="menu-toggle" onClick={toggleMenu}>
        &#9776;
      </button>
      
      <div className="contact-links">
        <a href="tel:+987654321984" className="call-link">Call</a>
        <a href="https://wa.me/+918580523265" className="whatsapp-link">WhatsApp</a>
      </div>
    </header>
  );
}

export default Header;
