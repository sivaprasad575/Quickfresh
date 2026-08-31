import React, { useState } from 'react';
import { Clock, Plus, Minus, Eye, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const ProductCard = ({ product }) => {
  const [selectedOptionIdx, setSelectedOptionIdx] = useState(0);
  const { 
    addToCart, 
    updateQuantity, 
    getItemQuantity, 
    setInspectedProduct 
  } = useCart();

  const currentOption = product.options[selectedOptionIdx] || product.options[0];
  const qty = getItemQuantity(product.id, selectedOptionIdx);

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart(product, selectedOptionIdx);
  };

  const handleIncrease = (e) => {
    e.stopPropagation();
    updateQuantity(product.id, selectedOptionIdx, qty + 1);
  };

  const handleDecrease = (e) => {
    e.stopPropagation();
    updateQuantity(product.id, selectedOptionIdx, qty - 1);
  };

  return (
    <div className="product-card">
      {/* Top Badges */}
      <div className="card-top-badges">
        {currentOption.discount ? (
          <span className="discount-badge">{currentOption.discount}</span>
        ) : <div />}

        <span className="eta-pill">
          <Clock size={12} color="#0c831f" />
          <span>{product.deliveryTime}</span>
        </span>
      </div>

      {/* Product Image with Quick View on hover */}
      <div 
        className="card-image-wrap" 
        onClick={() => setInspectedProduct(product)}
      >
        <img 
          src={product.image} 
          alt={product.name} 
          className="card-product-img"
          loading="lazy"
        />
        <div className="quick-view-overlay">
          <button className="quick-view-btn">
            <Eye size={14} style={{ display: 'inline', marginRight: 4 }} />
            Quick Inspect
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="card-content">
        {/* Veg icon & Farm Tag */}
        <div className="card-meta-row">
          <div className="veg-icon-box" title="100% Vegetarian">
            <div className="veg-icon-dot" />
          </div>
          {product.isOrganic && (
            <span className="product-tag-text">
              <Sparkles size={10} style={{ display: 'inline', marginRight: 2 }} />
              Organic
            </span>
          )}
          {product.tag && (
            <span style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600 }}>
              {product.tag}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 
          className="product-card-title"
          onClick={() => setInspectedProduct(product)}
          title={product.name}
        >
          {product.name}
        </h3>

        {/* Unit Selector Chips if multiple exist */}
        {product.options.length > 1 ? (
          <div className="unit-selector-wrap">
            {product.options.map((opt, idx) => (
              <button
                key={opt.unit}
                className={`unit-chip-btn ${selectedOptionIdx === idx ? 'active' : ''}`}
                onClick={() => setSelectedOptionIdx(idx)}
              >
                {opt.unit}
              </button>
            ))}
          </div>
        ) : (
          <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, padding: '2px 0' }}>
            {currentOption.unit}
          </div>
        )}
      </div>

      {/* Price & Add to Cart Controls */}
      <div className="card-bottom-row">
        <div className="price-box">
          <span className="current-price">₹{currentOption.price}</span>
          {currentOption.originalPrice && currentOption.originalPrice > currentOption.price && (
            <span className="original-price">₹{currentOption.originalPrice}</span>
          )}
        </div>

        {qty === 0 ? (
          <button 
            className="add-to-cart-btn"
            onClick={handleAdd}
          >
            ADD
          </button>
        ) : (
          <div className="qty-counter-box">
            <button className="qty-btn" onClick={handleDecrease} title="Decrease">
              <Minus size={14} />
            </button>
            <span className="qty-number">{qty}</span>
            <button className="qty-btn" onClick={handleIncrease} title="Increase">
              <Plus size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
