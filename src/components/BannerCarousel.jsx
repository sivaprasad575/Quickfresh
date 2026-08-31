import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Zap, Tag, Copy, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const BannerCarousel = () => {
  const { setSelectedCategory, applyCouponCode, showToast } = useCart();
  const [copiedCode, setCopiedCode] = React.useState(null);

  const handleCopyCoupon = (code) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    applyCouponCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <section className="banner-section">
      <div className="banner-grid">
        {/* Main Hero Card */}
        <div className="hero-banner">
          <div className="hero-banner-content">
            <div className="hero-pill">
              <Zap size={14} fill="#000" />
              <span>Fresh Harvested • Delivery in 10 Mins</span>
            </div>
            <h1 className="hero-title">
              Farm Fresh <span>Veggies & Fruits</span> At Wholesale Prices
            </h1>
            <p className="hero-desc">
              100% pesticide-screened green vegetables, crisp exotic greens, and unadulterated dairy delivered right from local polyhouses.
            </p>
            <button 
              className="hero-cta"
              onClick={() => {
                setSelectedCategory('fresh-vegetables');
                const el = document.getElementById('catalog-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span>Explore Fresh Veggies</span>
              <ArrowRight size={18} />
            </button>
          </div>

          <div className="hero-banner-visual">
            <img 
              src="https://images.unsplash.com/photo-1610348725531-843dff563e2c?w=500&auto=format&fit=crop&q=80" 
              alt="Fresh Farm Veggies Basket"
              className="hero-veggie-img" 
            />
          </div>
        </div>

        {/* Side Promo Banner */}
        <div className="side-promo-card">
          <div>
            <div className="side-promo-header">
              <Tag size={16} />
              <span>LIMITED TIME SAVER</span>
            </div>
            <h2 className="side-promo-title">
              Get Flat ₹50 OFF On First Fresh Box
            </h2>
            <p style={{ fontSize: '0.82rem', color: '#92400e', marginBottom: '14px' }}>
              Applicable on all Organic Vegetables, Exotics & Fruits on orders over ₹199.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <div className="side-promo-code">
              <span>FRESH50</span>
            </div>
            <button 
              style={{
                background: '#b45309',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '0.82rem',
                padding: '8px 14px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
              onClick={() => handleCopyCoupon('FRESH50')}
            >
              {copiedCode === 'FRESH50' ? <Check size={16} /> : <Copy size={16} />}
              <span>{copiedCode === 'FRESH50' ? 'Applied' : 'Apply Code'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
