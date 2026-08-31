import React, { useState } from 'react';
import { 
  X, 
  ShoppingBag, 
  Plus, 
  Minus, 
  Trash2, 
  Tag, 
  ArrowRight, 
  Sparkles, 
  Heart, 
  Check, 
  Percent
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { COUPONS } from '../data/coupons';

export const CartDrawer = () => {
  const { 
    isCartOpen, 
    setIsCartOpen, 
    cartItems, 
    updateQuantity, 
    totalItemsCount,
    itemsTotal,
    originalItemsTotal,
    amountToFreeDelivery,
    deliveryFee,
    HANDLING_FEE,
    appliedCoupon,
    applyCouponCode,
    removeCoupon,
    tipAmount,
    setTipAmount,
    grandTotal,
    totalCartSavings,
    setIsCheckoutModalOpen,
    setSelectedCategory
  } = useCart();

  const [inputCoupon, setInputCoupon] = useState('');
  const [showCouponList, setShowCouponList] = useState(false);

  if (!isCartOpen) return null;

  const handleApply = (codeToApply) => {
    const success = applyCouponCode(codeToApply || inputCoupon);
    if (success) {
      setInputCoupon('');
      setShowCouponList(false);
    }
  };

  return (
    <div className="drawer-backdrop" onClick={() => setIsCartOpen(false)}>
      <div 
        className="cart-drawer-panel"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="cart-drawer-header">
          <div className="cart-header-title">
            <ShoppingBag size={22} color="#0c831f" />
            <span>My Cart ({totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'})</span>
          </div>
          <button 
            className="cart-close-btn"
            onClick={() => setIsCartOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        {/* Free Delivery Bar */}
        <div className="free-delivery-bar-box">
          {amountToFreeDelivery > 0 ? (
            <>
              <div className="free-delivery-text">
                <Sparkles size={15} color="#166534" />
                <span>Add <strong>₹{amountToFreeDelivery}</strong> more to unlock <strong>FREE 10-Min Delivery</strong></span>
              </div>
              <div className="progress-track">
                <div 
                  className="progress-fill" 
                  style={{ width: `${Math.min(100, (itemsTotal / 199) * 100)}%` }} 
                />
              </div>
            </>
          ) : (
            <div className="free-delivery-text" style={{ color: '#0c831f' }}>
              <Check size={16} />
              <span>You unlocked <strong>Free 10-Min Delivery</strong></span>
            </div>
          )}
        </div>

        {/* Cart Items or Empty State */}
        {cartItems.length === 0 ? (
          <div style={{ 
            flex: 1, 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center', 
            padding: '30px', 
            textAlign: 'center' 
          }}>
            <img 
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=300&auto=format&fit=crop&q=80" 
              alt="Empty Fresh Basket" 
              style={{ width: '130px', height: '130px', borderRadius: '50%', objectFit: 'cover', marginBottom: '16px', opacity: 0.85 }} 
            />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '6px' }}>Your basket is feeling light</h3>
            <p style={{ color: '#64748b', fontSize: '0.88rem', marginBottom: '20px', maxWidth: '280px' }}>
              Explore farm fresh green vegetables, crisp fruits, and kitchen essentials delivered in 10 minutes.
            </p>
            <button 
              className="cart-cta-btn"
              onClick={() => {
                setIsCartOpen(false);
                setSelectedCategory('all');
              }}
            >
              Start Shopping Veggies
            </button>
          </div>
        ) : (
          <div className="cart-scroll-content">
            {/* Items List */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {cartItems.map((item) => {
                const opt = item.product.options[item.optionIndex];
                return (
                  <div key={`${item.product.id}-${item.optionIndex}`} className="cart-item-card">
                    <div className="cart-item-left">
                      <img src={item.product.image} alt={item.product.name} className="cart-item-thumb" />
                      <div className="cart-item-info">
                        <span className="cart-item-name">{item.product.name}</span>
                        <span className="cart-item-unit">{opt.unit}</span>
                        <span className="cart-item-price">₹{opt.price * item.quantity}</span>
                      </div>
                    </div>

                    <div className="qty-counter-box">
                      <button 
                        className="qty-btn"
                        onClick={() => updateQuantity(item.product.id, item.optionIndex, item.quantity - 1)}
                      >
                        {item.quantity === 1 ? <Trash2 size={13} /> : <Minus size={13} />}
                      </button>
                      <span className="qty-number">{item.quantity}</span>
                      <button 
                        className="qty-btn"
                        onClick={() => updateQuantity(item.product.id, item.optionIndex, item.quantity + 1)}
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Coupons Section */}
            <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#334155', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Tag size={15} color="#0c831f" /> Apply Promo Code
                </span>
                <button 
                  style={{ fontSize: '0.78rem', color: '#0c831f', fontWeight: 700 }}
                  onClick={() => setShowCouponList(!showCouponList)}
                >
                  {showCouponList ? 'Hide Coupons' : 'View All'}
                </button>
              </div>

              {appliedCoupon ? (
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between', 
                  background: '#e8f5e9', 
                  padding: '8px 12px', 
                  borderRadius: '8px',
                  border: '1px solid #a5d6a7'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Percent size={16} color="#0c831f" />
                    <div>
                      <span style={{ fontWeight: 800, fontSize: '0.85rem', color: '#1b5e20' }}>{appliedCoupon.code} Applied</span>
                      <span style={{ display: 'block', fontSize: '0.72rem', color: '#2e7d32' }}>{appliedCoupon.title}</span>
                    </div>
                  </div>
                  <button 
                    onClick={removeCoupon} 
                    style={{ color: '#d32f2f', fontSize: '0.78rem', fontWeight: 800 }}
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="text"
                    placeholder="Enter coupon (e.g. FRESH50)"
                    value={inputCoupon}
                    onChange={(e) => setInputCoupon(e.target.value.toUpperCase())}
                    style={{
                      flex: 1,
                      padding: '8px 12px',
                      borderRadius: '8px',
                      border: '1px solid #cbd5e1',
                      fontSize: '0.82rem',
                      textTransform: 'uppercase',
                      fontWeight: 700
                    }}
                  />
                  <button
                    onClick={() => handleApply()}
                    style={{
                      background: '#0c831f',
                      color: '#ffffff',
                      padding: '8px 14px',
                      borderRadius: '8px',
                      fontWeight: 800,
                      fontSize: '0.82rem'
                    }}
                  >
                    Apply
                  </button>
                </div>
              )}

              {/* Coupon list dropdown */}
              {showCouponList && !appliedCoupon && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '12px' }}>
                  {COUPONS.map(c => (
                    <div 
                      key={c.code}
                      style={{ 
                        background: '#ffffff', 
                        padding: '10px 12px', 
                        borderRadius: '8px', 
                        border: '1px dashed #cbd5e1',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between'
                      }}
                    >
                      <div>
                        <span style={{ fontWeight: 800, fontSize: '0.85rem', color: '#0c831f' }}>{c.code}</span>
                        <p style={{ fontSize: '0.74rem', color: '#64748b', margin: 0 }}>{c.description}</p>
                      </div>
                      <button 
                        style={{ color: '#0c831f', fontWeight: 800, fontSize: '0.78rem', padding: '4px 8px', borderRadius: '4px', background: '#e8f5e9' }}
                        onClick={() => handleApply(c.code)}
                      >
                        Apply
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Tip Delivery Partner */}
            <div className="tip-section">
              <div className="tip-title">
                <Heart size={15} color="#e11d48" fill="#e11d48" />
                <span>Tip your superfast Delivery Partner</span>
              </div>
              <p style={{ fontSize: '0.74rem', color: '#64748b', marginBottom: '10px' }}>
                100% of the tip goes directly to your rider partner.
              </p>
              <div className="tip-pills-row">
                {[0, 10, 20, 30, 50].map((amount) => (
                  <button
                    key={amount}
                    className={`tip-pill-btn ${tipAmount === amount ? 'active' : ''}`}
                    onClick={() => setTipAmount(amount)}
                  >
                    {amount === 0 ? 'None' : `₹${amount}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Bill Breakdown */}
            <div className="bill-breakdown-card">
              <div className="bill-title">Bill Summary</div>
              
              <div className="bill-row">
                <span>Item Total ({totalItemsCount} items)</span>
                <span>₹{itemsTotal}</span>
              </div>

              {originalItemsTotal > itemsTotal && (
                <div className="bill-row">
                  <span>Product Savings</span>
                  <span className="savings-highlight">-₹{originalItemsTotal - itemsTotal}</span>
                </div>
              )}

              {appliedCoupon && (
                <div className="bill-row">
                  <span>Coupon Discount ({appliedCoupon.code})</span>
                  <span className="savings-highlight">-₹{appliedCoupon.discountAmount || 0}</span>
                </div>
              )}

              <div className="bill-row">
                <span>Delivery Fee (10-min Express)</span>
                {deliveryFee === 0 ? (
                  <span className="savings-highlight"><s style={{ color: '#94a3b8', marginRight: 4 }}>₹25</s> FREE</span>
                ) : (
                  <span>₹{deliveryFee}</span>
                )}
              </div>

              <div className="bill-row">
                <span>Handling & Safety Fee</span>
                <span>₹{HANDLING_FEE}</span>
              </div>

              {tipAmount > 0 && (
                <div className="bill-row">
                  <span>Delivery Partner Tip</span>
                  <span>₹{tipAmount}</span>
                </div>
              )}

              <div className="bill-row total">
                <span>To Pay</span>
                <span>₹{grandTotal}</span>
              </div>
            </div>

            {/* Total Savings Badge */}
            {totalCartSavings > 0 && (
              <div style={{
                background: '#f0fdf4',
                border: '1px solid #bbf7d0',
                padding: '10px 14px',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: '#166534',
                fontSize: '0.85rem',
                fontWeight: 700
              }}>
                <Sparkles size={16} color="#16a34a" />
                <span>Total savings on this order: <strong>₹{totalCartSavings}</strong></span>
              </div>
            )}
          </div>
        )}

        {/* Footer Checkout CTA */}
        {cartItems.length > 0 && (
          <div className="cart-drawer-footer">
            <button 
              className="checkout-btn"
              onClick={() => {
                setIsCheckoutModalOpen(true);
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', lineHeight: 1.2 }}>
                <span style={{ fontSize: '0.78rem', opacity: 0.9 }}>TOTAL</span>
                <span>₹{grandTotal}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span>Proceed to Checkout</span>
                <ArrowRight size={18} />
              </div>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
