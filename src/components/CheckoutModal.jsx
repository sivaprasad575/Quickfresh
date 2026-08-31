import React, { useState } from 'react';
import { 
  X, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  CreditCard, 
  Smartphone, 
  Banknote, 
  CheckCircle2, 
  BellOff, 
  DoorOpen, 
  PhoneOff, 
  Dog,
  Sparkles,
  Lock
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCart } from '../context/CartContext';

export const CheckoutModal = () => {
  const { 
    isCheckoutModalOpen, 
    setIsCheckoutModalOpen, 
    selectedAddress, 
    setIsAddressModalOpen,
    grandTotal, 
    totalItemsCount,
    instructions,
    toggleInstruction,
    placeOrder,
    totalCartSavings
  } = useCart();

  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [deliverySlot, setDeliverySlot] = useState('instant'); // 'instant' | 'slot'
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isCheckoutModalOpen) return null;

  const handleConfirmOrder = () => {
    setIsProcessing(true);

    setTimeout(() => {
      // Trigger festive celebration confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // fallback if canvas not available
      }

      placeOrder(paymentMethod);
      setIsProcessing(false);
    }, 900);
  };

  return (
    <div className="modal-overlay" onClick={() => setIsCheckoutModalOpen(false)}>
      <div 
        className="modal-content-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Lock size={18} color="#0c831f" />
            <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }}>Quick 1-Click Checkout</h2>
          </div>
          <button 
            className="cart-close-btn"
            onClick={() => setIsCheckoutModalOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="modal-body">
          {/* Delivery Location Section */}
          <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>
                Delivering To ({selectedAddress?.tag || 'Home'})
              </span>
              <button 
                style={{ fontSize: '0.78rem', color: '#0c831f', fontWeight: 800 }}
                onClick={() => setIsAddressModalOpen(true)}
              >
                Change Address
              </button>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
              <MapPin size={18} color="#0c831f" style={{ marginTop: '2px', flexShrink: 0 }} />
              <div>
                <p style={{ fontSize: '0.9rem', fontWeight: 700, color: '#1e293b', margin: 0 }}>
                  {selectedAddress?.street}
                </p>
                <p style={{ fontSize: '0.78rem', color: '#64748b', margin: '2px 0 0' }}>
                  {selectedAddress?.area} • PIN {selectedAddress?.pincode}
                </p>
              </div>
            </div>
          </div>

          {/* Delivery Speed / Slot Selector */}
          <div>
            <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '8px' }}>
              Select Delivery Speed
            </span>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div 
                style={{
                  padding: '12px',
                  borderRadius: '10px',
                  border: deliverySlot === 'instant' ? '2px solid #0c831f' : '1px solid #cbd5e1',
                  background: deliverySlot === 'instant' ? '#f0fdf4' : '#ffffff',
                  cursor: 'pointer'
                }}
                onClick={() => setDeliverySlot('instant')}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#0c831f', fontWeight: 800, fontSize: '0.85rem' }}>
                  <Clock size={15} />
                  <span>10 MINS EXPRESS</span>
                </div>
                <p style={{ fontSize: '0.75rem', color: '#64748b', margin: '4px 0 0' }}>
                  Dark Store packing right now
                </p>
              </div>

              <div 
                style={{
                  padding: '12px',
                  borderRadius: '10px',
                  border: deliverySlot === 'slot' ? '2px solid #0c831f' : '1px solid #cbd5e1',
                  background: deliverySlot === 'slot' ? '#f0fdf4' : '#ffffff',
                  cursor: 'pointer'
                }}
                onClick={() => setDeliverySlot('slot')}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#334155', fontWeight: 800, fontSize: '0.85rem' }}>
                  <span>Tomorrow Morning (6:00 AM)</span>
                </div>
                <p style={{ fontSize: '0.75rem', color: '#64748b', margin: '4px 0 0' }}>
                  Fresh morning harvested batch
                </p>
              </div>
            </div>
          </div>

          {/* Delivery Instructions */}
          <div>
            <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '8px' }}>
              Delivery Partner Instructions
            </span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '8px' }}>
              <button 
                type="button"
                style={{
                  padding: '8px 10px',
                  borderRadius: '8px',
                  border: instructions.dontRing ? '1.5px solid #0c831f' : '1px solid #e2e8f0',
                  background: instructions.dontRing ? '#e8f5e9' : '#f8fafc',
                  color: instructions.dontRing ? '#0c831f' : '#475569',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
                onClick={() => toggleInstruction('dontRing')}
              >
                <BellOff size={14} />
                <span>Don't ring bell</span>
              </button>

              <button 
                type="button"
                style={{
                  padding: '8px 10px',
                  borderRadius: '8px',
                  border: instructions.leaveAtDoor ? '1.5px solid #0c831f' : '1px solid #e2e8f0',
                  background: instructions.leaveAtDoor ? '#e8f5e9' : '#f8fafc',
                  color: instructions.leaveAtDoor ? '#0c831f' : '#475569',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
                onClick={() => toggleInstruction('leaveAtDoor')}
              >
                <DoorOpen size={14} />
                <span>Leave at door</span>
              </button>

              <button 
                type="button"
                style={{
                  padding: '8px 10px',
                  borderRadius: '8px',
                  border: instructions.avoidCalling ? '1.5px solid #0c831f' : '1px solid #e2e8f0',
                  background: instructions.avoidCalling ? '#e8f5e9' : '#f8fafc',
                  color: instructions.avoidCalling ? '#0c831f' : '#475569',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
                onClick={() => toggleInstruction('avoidCalling')}
              >
                <PhoneOff size={14} />
                <span>Avoid calling</span>
              </button>

              <button 
                type="button"
                style={{
                  padding: '8px 10px',
                  borderRadius: '8px',
                  border: instructions.petAtHome ? '1.5px solid #0c831f' : '1px solid #e2e8f0',
                  background: instructions.petAtHome ? '#e8f5e9' : '#f8fafc',
                  color: instructions.petAtHome ? '#0c831f' : '#475569',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
                onClick={() => toggleInstruction('petAtHome')}
              >
                <Dog size={14} />
                <span>Pet at home</span>
              </button>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div>
            <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: '8px' }}>
              Choose Payment Method
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {/* UPI */}
              <div 
                style={{
                  padding: '12px',
                  borderRadius: '10px',
                  border: paymentMethod === 'UPI' ? '2px solid #0c831f' : '1px solid #e2e8f0',
                  background: paymentMethod === 'UPI' ? '#f0fdf4' : '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer'
                }}
                onClick={() => setPaymentMethod('UPI')}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Smartphone size={20} color="#0c831f" />
                  <div>
                    <span style={{ fontSize: '0.88rem', fontWeight: 800, color: '#1e293b', display: 'block' }}>
                      UPI (Google Pay / PhonePe / Paytm / QR)
                    </span>
                    <span style={{ fontSize: '0.74rem', color: '#16a34a', fontWeight: 700 }}>
                      Instant Payment Approval
                    </span>
                  </div>
                </div>
                <div style={{
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  border: paymentMethod === 'UPI' ? '5px solid #0c831f' : '2px solid #cbd5e1'
                }} />
              </div>

              {/* Card */}
              <div 
                style={{
                  padding: '12px',
                  borderRadius: '10px',
                  border: paymentMethod === 'Card' ? '2px solid #0c831f' : '1px solid #e2e8f0',
                  background: paymentMethod === 'Card' ? '#f0fdf4' : '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer'
                }}
                onClick={() => setPaymentMethod('Card')}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <CreditCard size={20} color="#0284c7" />
                  <div>
                    <span style={{ fontSize: '0.88rem', fontWeight: 800, color: '#1e293b', display: 'block' }}>
                      Credit / Debit Card
                    </span>
                    <span style={{ fontSize: '0.74rem', color: '#64748b' }}>
                      Visa, Mastercard, RuPay & Amex
                    </span>
                  </div>
                </div>
                <div style={{
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  border: paymentMethod === 'Card' ? '5px solid #0c831f' : '2px solid #cbd5e1'
                }} />
              </div>

              {/* Cash on Delivery */}
              <div 
                style={{
                  padding: '12px',
                  borderRadius: '10px',
                  border: paymentMethod === 'COD' ? '2px solid #0c831f' : '1px solid #e2e8f0',
                  background: paymentMethod === 'COD' ? '#f0fdf4' : '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer'
                }}
                onClick={() => setPaymentMethod('COD')}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Banknote size={20} color="#b45309" />
                  <div>
                    <span style={{ fontSize: '0.88rem', fontWeight: 800, color: '#1e293b', display: 'block' }}>
                      Cash on Delivery
                    </span>
                    <span style={{ fontSize: '0.74rem', color: '#64748b' }}>
                      Pay via Cash or UPI at your doorstep
                    </span>
                  </div>
                </div>
                <div style={{
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  border: paymentMethod === 'COD' ? '5px solid #0c831f' : '2px solid #cbd5e1'
                }} />
              </div>
            </div>
          </div>

          {/* Place Order CTA */}
          <button 
            className="cart-cta-btn"
            style={{ 
              width: '100%', 
              padding: '16px', 
              fontSize: '1.05rem', 
              justifyContent: 'center',
              marginTop: '8px'
            }}
            disabled={isProcessing}
            onClick={handleConfirmOrder}
          >
            {isProcessing ? (
              <span>Connecting to Dark Store...</span>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sparkles size={20} />
                <span>Place Order • ₹{grandTotal}</span>
              </div>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
