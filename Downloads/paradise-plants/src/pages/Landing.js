import React from 'react';
import { Link } from 'react-router-dom';
import './Landing.css';

export default function Landing() {
  return (
    <div className="landing">
      <div className="landing-overlay" />
      <div className="landing-content">
        <p className="landing-eyebrow">Welcome to</p>
        <h1 className="landing-title">Paradise Plants</h1>
        <p className="landing-desc">
          We curate the world's most extraordinary houseplants — from lush tropicals 
          to sculptural succulents — and deliver them directly to your doorstep. 
          Transform your living space into a breathing, living sanctuary.
        </p>
        <Link to="/products" className="landing-btn">
          Get Started
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </Link>
      </div>
      <div className="landing-scroll-hint">
        <span>Scroll to explore</span>
      </div>
    </div>
  );
}
