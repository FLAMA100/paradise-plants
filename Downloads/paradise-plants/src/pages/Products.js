import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, selectAddedIds } from '../store/cartSlice';
import { plants, categories } from '../data/plants';
import './Products.css';

export default function Products() {
  const dispatch = useDispatch();
  const addedIds = useSelector(selectAddedIds);

  return (
    <div className="products-page">
      <div className="products-hero">
        <h1 className="products-title">Our Plants</h1>
        <p className="products-subtitle">Each plant is hand-selected and shipped with care</p>
      </div>

      {categories.map(category => (
        <section key={category} className="category-section">
          <div className="category-header">
            <h2 className="category-title">{category}</h2>
            <div className="category-line" />
          </div>
          <div className="plant-grid">
            {plants
              .filter(p => p.category === category)
              .map(plant => {
                const added = addedIds.includes(plant.id);
                return (
                  <div key={plant.id} className="plant-card">
                    <div className="plant-img-wrap">
                      <img src={plant.image} alt={plant.name} className="plant-img" />
                    </div>
                    <div className="plant-info">
                      <h3 className="plant-name">{plant.name}</h3>
                      <p className="plant-price">${plant.price.toFixed(2)}</p>
                      <button
                        className={`add-btn ${added ? 'added' : ''}`}
                        disabled={added}
                        onClick={() => dispatch(addToCart(plant))}
                      >
                        {added ? (
                          <>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                              <polyline points="20 6 9 17 4 12"/>
                            </svg>
                            Added to Cart
                          </>
                        ) : (
                          <>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                              <line x1="12" y1="5" x2="12" y2="19"/>
                              <line x1="5" y1="12" x2="19" y2="12"/>
                            </svg>
                            Add to Cart
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
          </div>
        </section>
      ))}
    </div>
  );
}
