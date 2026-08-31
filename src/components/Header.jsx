import React from 'react';
import { 
  ShoppingBag, 
  Search, 
  MapPin, 
  Clock, 
  User, 
  X, 
  Sparkles, 
  ChevronDown,
  Navigation,
  Bike
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Header = () => {
  const { 
    totalItemsCount, 
    grandTotal, 
    setIsCartOpen, 
    selectedAddress, 
    setIsAddressModalOpen,
    searchQuery,
    setSearchQuery,
    setIsOrdersHistoryOpen,
    activeOrder,
    setIsOrderTrackingOpen,
    user,
    logoutUser,
    setIsLoginModalOpen,
    setCurrentPage
  } = useCart();

  return (
    <header className="header-wrapper">
      {/* Quick Express Banner */}
      <div className="top-bar-express">
        <Sparkles size={16} />
        <span>10-Minute Fast Delivery | Free Delivery on orders above ₹199</span>
      </div>

      <div className="header-main">
        {/* Brand & Location */}
        <div className="brand-section">
          <div className="brand-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="brand-logo-icon">
              <ShoppingBag size={22} />
            </div>
            <div className="brand-text-wrapper">
              <span className="brand-name">Quick<span>Fresh</span></span>
              <span className="brand-tagline">10 Min Grocery & Veggies</span>
            </div>
          </div>

          {/* Location / ETA Chip */}
          <div className="delivery-location-chip" onClick={() => setIsAddressModalOpen(true)}>
            <div className="delivery-time-badge">
              <Clock size={16} color="#0c831f" />
              <span>9 MINS</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <span style={{ fontSize: '0.72rem', fontWeight: '800', color: '#1e293b', textTransform: 'uppercase' }}>
                Delivery to {selectedAddress?.tag || 'Home'}
              </span>
              <span className="delivery-addr-text">
                {selectedAddress?.street ? `${selectedAddress.street}, ${selectedAddress.area}` : 'Select location'}
              </span>
            </div>
            <ChevronDown size={14} color="#64748b" style={{ flexShrink: 0 }} />
          </div>
        </div>

        {/* Live Search Input */}
        <div className="search-container">
          <Search size={18} className="search-icon-left" />
          <input
            type="text"
            className="search-input-box"
            placeholder='Search "fresh tomatoes", "spinach", "broccoli", "milk", "atta"...'
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button 
              className="search-clear-btn"
              onClick={() => setSearchQuery('')}
              title="Clear search"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Header Right Actions */}
        <div className="header-actions">
          {/* Active Live Order Pill if exists */}
          {activeOrder && (
            <button 
              className="live-order-badge-btn"
              onClick={() => setIsOrderTrackingOpen(true)}
              title="Track live 10-min delivery"
            >
              <Bike size={18} />
              <span>Track Delivery (9m)</span>
            </button>
          )}

          {/* User Login / Profile */}
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button 
                className="nav-btn"
                onClick={() => setIsOrdersHistoryOpen(true)}
                title="View Account & Orders"
                style={{ background: '#e8f5e9', borderColor: '#a5d6a7', color: '#1b5e20' }}
              >
                <User size={18} color="#0c831f" />
                <span>{user.name?.split(' ')[0] || 'My Account'}</span>
              </button>
              <button
                style={{
                  fontSize: '0.78rem',
                  color: '#d32f2f',
                  fontWeight: 700,
                  padding: '6px 10px',
                  borderRadius: '6px',
                  background: '#ffebee'
                }}
                onClick={logoutUser}
                title="Log Out"
              >
                Logout
              </button>
            </div>
          ) : (
            <button 
              className="nav-btn"
              onClick={() => setCurrentPage('login')}
              title="Log In / Sign Up"
              style={{ fontWeight: 800 }}
            >
              <User size={18} color="#0c831f" />
              <span>Login</span>
            </button>
          )}

          {/* Cart CTA */}
          <button 
            className="cart-cta-btn"
            onClick={() => setIsCartOpen(true)}
            title="Open Cart"
          >
            <ShoppingBag size={20} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', lineHeight: 1.1 }}>
              <span style={{ fontSize: '0.75rem', opacity: 0.9 }}>
                {totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'}
              </span>
              <span>₹{grandTotal > 0 ? grandTotal : '0'}</span>
            </div>
            {totalItemsCount > 0 && (
              <span className="cart-counter-pill">{totalItemsCount}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
