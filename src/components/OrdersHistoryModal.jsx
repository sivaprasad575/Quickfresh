import React from 'react';
import { 
  X, 
  ShoppingBag, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  RotateCcw,
  Bike
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export const OrdersHistoryModal = () => {
  const { 
    isOrdersHistoryOpen, 
    setIsOrdersHistoryOpen, 
    orderHistory, 
    addToCart, 
    setIsOrderTrackingOpen,
    setActiveOrder,
    showToast 
  } = useCart();

  if (!isOrdersHistoryOpen) return null;

  const handleReorder = (order) => {
    order.items.forEach(item => {
      addToCart(item.product, item.optionIndex);
    });
    setIsOrdersHistoryOpen(false);
    showToast('Items from previous order added to your cart!', 'success');
  };

  const handleTrack = (order) => {
    setActiveOrder(order);
    setIsOrdersHistoryOpen(false);
    setIsOrderTrackingOpen(true);
  };

  return (
    <div className="modal-overlay" onClick={() => setIsOrdersHistoryOpen(false)}>
      <div 
        className="modal-content-card"
        style={{ maxWidth: '640px' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShoppingBag size={20} color="#0c831f" />
            <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }}>My Orders & Receipts</h2>
          </div>
          <button 
            className="cart-close-btn"
            onClick={() => setIsOrdersHistoryOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="modal-body">
          {orderHistory.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 20px' }}>
              <Clock size={48} color="#94a3b8" style={{ margin: '0 auto 12px' }} />
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#1e293b' }}>No orders placed yet</h3>
              <p style={{ fontSize: '0.85rem', color: '#64748b' }}>
                Your completed and active 10-minute grocery shipments will show up here.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {orderHistory.map((order) => (
                <div 
                  key={order.orderId}
                  style={{
                    background: '#f8fafc',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a' }}>
                        Order #{order.orderId}
                      </span>
                      <span style={{ fontSize: '0.74rem', color: '#64748b', display: 'block' }}>
                        {new Date(order.createdAt).toLocaleString()}
                      </span>
                    </div>

                    <div style={{
                      background: '#e8f5e9',
                      color: '#0c831f',
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      padding: '4px 10px',
                      borderRadius: '20px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      <CheckCircle2 size={13} />
                      <span>{order.status === 'confirmed' ? 'In Progress' : 'Delivered'}</span>
                    </div>
                  </div>

                  {/* Thumbnails */}
                  <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
                    {order.items.map((item, idx) => (
                      <img 
                        key={idx}
                        src={item.product.image} 
                        alt={item.product.name} 
                        style={{ width: '42px', height: '42px', borderRadius: '8px', objectFit: 'cover', border: '1px solid #e2e8f0' }}
                        title={`${item.product.name} (${item.quantity})`}
                      />
                    ))}
                  </div>

                  {/* Summary row */}
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between', 
                    borderTop: '1px solid #e2e8f0', 
                    paddingTop: '10px' 
                  }}>
                    <div>
                      <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Total Paid:</span>
                      <span style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a', marginLeft: '6px' }}>
                        ₹{order.grandTotal}
                      </span>
                    </div>

                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        style={{
                          background: '#0c831f',
                          color: '#ffffff',
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          padding: '6px 12px',
                          borderRadius: '6px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px'
                        }}
                        onClick={() => handleTrack(order)}
                      >
                        <Bike size={14} />
                        <span>Live Track</span>
                      </button>

                      <button
                        style={{
                          background: '#ffffff',
                          border: '1px solid #cbd5e1',
                          color: '#334155',
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          padding: '6px 12px',
                          borderRadius: '6px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px'
                        }}
                        onClick={() => handleReorder(order)}
                      >
                        <RotateCcw size={14} />
                        <span>Reorder</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
