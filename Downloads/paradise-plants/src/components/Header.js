import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectTotalItems } from '../store/cartSlice';
import './Header.css';

export default function Header() {
  const totalItems = useSelector(selectTotalItems);
  const location = useLocation();

  return (
    <header className="header">
      <Link to="/" className="header-brand">
        <span className="header-leaf">🌿</span>
        <span className="header-name">Paradise Plants</span>
      </Link>

      <nav className="header-nav">
        <Link
          to="/products"
          className={`nav-link ${location.pathname === '/products' ? 'active' : ''}`}
        >
          Shop
        </Link>
        <Link
          to="/cart"
          className={`nav-link cart-link ${location.pathname === '/cart' ? 'active' : ''}`}
        >
          <svg className="cart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 01-8 0"/>
          </svg>
          {totalItems > 0 && (
            <span className="cart-badge">{totalItems}</span>
          )}
        </Link>
      </nav>
    </header>
  );
}
