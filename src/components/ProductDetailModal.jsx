import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  Plus, 
  Minus, 
  Sparkles, 
  CheckCircle2, 
  ThermometerSnowflake,
  Activity
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export const ProductDetailModal = () => {
  const { 
    inspectedProduct, 
    setInspectedProduct, 
    addToCart, 
    updateQuantity, 
    getItemQuantity 
  } = useCart();
  const [selectedOptIdx, setSelectedOptIdx] = useState(0);

  if (!inspectedProduct) return null;

  const currentOption = inspectedProduct.options[selectedOptIdx] || inspectedProduct.options[0];
  const qty = getItemQuantity(inspectedProduct.id, selectedOptIdx);

  return (
    <div className="modal-overlay" onClick={() => setInspectedProduct(null)}>
      <div 
        className="modal-content-card" 
        style={{ maxWidth: '680px' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div className="veg-icon-box">
              <div className="veg-icon-dot" />
            </div>
            <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0c831f' }}>
              Freshness Inspected & Grade-A Certified
            </span>
          </div>
          <button 
            className="cart-close-btn"
            onClick={() => setInspectedProduct(null)}
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
            {/* Left Image & Freshness gauge */}
            <div>
              <div style={{ position: 'relative', borderRadius: '14px', overflow: 'hidden', height: '240px' }}>
                <img 
                  src={inspectedProduct.image} 
                  alt={inspectedProduct.name} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{
                  position: 'absolute',
                  bottom: '10px',
                  left: '10px',
                  background: 'rgba(0,0,0,0.75)',
                  backdropFilter: 'blur(4px)',
                  color: '#ffffff',
                  padding: '4px 10px',
                  borderRadius: '20px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  <Clock size={12} color="#f8cb46" />
                  <span>Delivers in {inspectedProduct.deliveryTime}</span>
                </div>
              </div>

              {/* Freshness Rating Bar */}
              <div style={{ 
                marginTop: '14px', 
                background: '#f0fdf4', 
                padding: '12px', 
                borderRadius: '10px', 
                border: '1px solid #bbf7d0' 
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 800, color: '#166534', marginBottom: '6px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Activity size={14} /> Freshness Score
                  </span>
                  <span>{inspectedProduct.freshnessScore || 98}% Verified</span>
                </div>
                <div className="progress-track" style={{ height: '8px' }}>
                  <div 
                    className="progress-fill" 
                    style={{ width: `${inspectedProduct.freshnessScore || 98}%` }} 
                  />
                </div>
              </div>
            </div>

            {/* Right Details */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '6px', lineHeight: 1.2 }}>
                  {inspectedProduct.name}
                </h2>
                <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '14px' }}>
                  {inspectedProduct.description}
                </p>

                {/* Origin and Shelf Life */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.82rem', background: '#f8fafc', padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#334155' }}>
                    <MapPin size={15} color="#0c831f" />
                    <span><strong>Source Farm:</strong> {inspectedProduct.origin}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#334155' }}>
                    <ThermometerSnowflake size={15} color="#0284c7" />
                    <span><strong>Shelf Life:</strong> {inspectedProduct.shelfLife}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#334155' }}>
                    <ShieldCheck size={15} color="#16a34a" />
                    <span><strong>Storage:</strong> {inspectedProduct.storageTip}</span>
                  </div>
                </div>
              </div>

              {/* Pack Size Selector */}
              <div style={{ marginTop: '16px' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#334155', display: 'block', marginBottom: '6px' }}>
                  Select Pack Size:
                </span>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {inspectedProduct.options.map((opt, idx) => (
                    <button
                      key={opt.unit}
                      onClick={() => setSelectedOptIdx(idx)}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '8px',
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        border: selectedOptIdx === idx ? '2px solid #0c831f' : '1px solid #cbd5e1',
                        background: selectedOptIdx === idx ? '#e8f5e9' : '#ffffff',
                        color: selectedOptIdx === idx ? '#0c831f' : '#334155'
                      }}
                    >
                      {opt.unit} • ₹{opt.price}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Nutritional Breakdown Table if available */}
          {inspectedProduct.nutrition && (
            <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '8px' }}>
                Nutritional Values & Key Nutrients (Per serving)
              </span>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '8px' }}>
                {Object.entries(inspectedProduct.nutrition).map(([key, val]) => (
                  <div key={key} style={{ background: '#ffffff', padding: '8px 10px', borderRadius: '8px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
                    <span style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'capitalize', display: 'block' }}>
                      {key.replace(/([A-Z])/g, ' $1')}
                    </span>
                    <span style={{ fontSize: '0.88rem', fontWeight: 800, color: '#0f172a' }}>
                      {val}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bottom Action Row in Modal */}
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between', 
            paddingTop: '12px', 
            borderTop: '1px solid #f1f5f9' 
          }}>
            <div>
              <span style={{ fontSize: '0.75rem', color: '#64748b', display: 'block' }}>Price for {currentOption.unit}</span>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                <span style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0f172a', fontFamily: 'Outfit, sans-serif' }}>
                  ₹{currentOption.price}
                </span>
                {currentOption.originalPrice && (
                  <span style={{ fontSize: '0.9rem', color: '#94a3b8', textDecoration: 'line-through' }}>
                    ₹{currentOption.originalPrice}
                  </span>
                )}
              </div>
            </div>

            {qty === 0 ? (
              <button 
                className="cart-cta-btn" 
                style={{ padding: '12px 30px', fontSize: '1rem' }}
                onClick={() => addToCart(inspectedProduct, selectedOptIdx)}
              >
                Add {currentOption.unit} to Cart
              </button>
            ) : (
              <div className="qty-counter-box" style={{ padding: '6px 14px' }}>
                <button 
                  className="qty-btn" 
                  style={{ width: '32px', height: '32px' }}
                  onClick={() => updateQuantity(inspectedProduct.id, selectedOptIdx, qty - 1)}
                >
                  <Minus size={18} />
                </button>
                <span className="qty-number" style={{ fontSize: '1.1rem', minWidth: '30px' }}>{qty}</span>
                <button 
                  className="qty-btn" 
                  style={{ width: '32px', height: '32px' }}
                  onClick={() => updateQuantity(inspectedProduct.id, selectedOptIdx, qty + 1)}
                >
                  <Plus size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
