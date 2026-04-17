import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectCartItems,
  selectTotalItems,
  selectTotalCost,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from '../store/cartSlice';
import './Cart.css';

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const totalItems = useSelector(selectTotalItems);
  const totalCost = useSelector(selectTotalCost);
  const [checkedOut, setCheckedOut] = useState(false);

  if (items.length === 0) {
    return (
      <div className="cart-page cart-empty">
        <div className="empty-icon">🪴</div>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added any plants yet.</p>
        <Link to="/products" className="continue-btn">Browse Plants</Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header-bar">
        <h1 className="cart-title">Shopping Cart</h1>
        <div className="cart-meta">
          <span className="cart-count">{totalItems} {totalItems === 1 ? 'item' : 'items'} in your cart</span>
        </div>
      </div>

      <div className="cart-layout">
        {/* Items list */}
        <div className="cart-items">
          {items.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item-img" />
              <div className="cart-item-info">
                <h3 className="cart-item-name">{item.name}</h3>
                <p className="cart-item-price">Unit price: ${item.price.toFixed(2)}</p>
              </div>
              <div className="cart-item-controls">
                <button
                  className="qty-btn"
                  onClick={() => dispatch(decreaseQuantity(item.id))}
                  aria-label="Decrease quantity"
                >−</button>
                <span className="qty-num">{item.quantity}</span>
                <button
                  className="qty-btn"
                  onClick={() => dispatch(increaseQuantity(item.id))}
                  aria-label="Increase quantity"
                >+</button>
              </div>
              <div className="cart-item-subtotal">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
              <button
                className="delete-btn"
                onClick={() => dispatch(removeFromCart(item.id))}
                aria-label="Remove item"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="3 6 5 6 21 6"/>
                  <path d="M19 6l-1 14H6L5 6"/>
                  <path d="M10 11v6M14 11v6"/>
                  <path d="M9 6V4h6v2"/>
                </svg>
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="cart-summary">
          <h2 className="summary-title">Order Summary</h2>
          <div className="summary-row">
            <span>Items ({totalItems})</span>
            <span>${totalCost.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span className="free-ship">Free</span>
          </div>
          <div className="summary-divider" />
          <div className="summary-row total-row">
            <span>Total</span>
            <span>${totalCost.toFixed(2)}</span>
          </div>

          {checkedOut ? (
            <div className="coming-soon-msg">
              🎉 Coming Soon! Checkout is under construction.
            </div>
          ) : (
            <button className="checkout-btn" onClick={() => setCheckedOut(true)}>
              Proceed to Checkout
            </button>
          )}

          <Link to="/products" className="continue-shop-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 5l-7 7 7 7"/>
            </svg>
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
