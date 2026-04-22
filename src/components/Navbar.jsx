import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Badge from '@mui/material/Badge';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import './Navbar.css';
import Title from '../assets/img/Title.png';

const Navbar = ({ count = 0 }) => {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar">
      <div className="logo-wrap">
        <Link to="/" onClick={closeMenu} className="logo-link">
          <img src={Title} alt="Quirky Fruity" className="nav-logo" />
        </Link>
      </div>

      <ul className={`nav-links ${isOpen ? "open" : ""}`}>
        <li><a href="#home" onClick={closeMenu} className="active">Home</a></li>
        <li><a href="#menu" onClick={closeMenu}>Beverages</a></li>
        <li><a href="#gallery" onClick={closeMenu}>Stores</a></li>
        <li><a href="/about" onClick={closeMenu}>About</a></li>
      </ul>

      <div className="nav-cart-wrap" aria-label={`Shopping cart, ${count} items`}>
        <Badge badgeContent={count} color="warning" showZero max={99}>
          <ShoppingCartIcon sx={{ color: '#111', fontSize: 28 }} aria-hidden />
        </Badge>
      </div>

      <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>
    </nav>
  );
};

export default Navbar;