import React, { useState, useEffect } from 'react';
import { 
  X, 
  Bike, 
  MapPin, 
  Store, 
  Clock, 
  Phone, 
  ShieldCheck, 
  CheckCircle2, 
  PackageCheck, 
  Sparkles,
  ShoppingBag,
  RotateCcw
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCart } from '../context/CartContext';

export const OrderTrackingModal = () => {
  const { 
    isOrderTrackingOpen, 
    setIsOrderTrackingOpen, 
    activeOrder, 
    setActiveOrder, 
    showToast 
  } = useCart();

  const [currentStep, setCurrentStep] = useState(1);
  const [timeLeftMins, setTimeLeftMins] = useState(9);
  const [timeLeftSecs, setTimeLeftSecs] = useState(45);

  // Auto-progress simulation timer
  useEffect(() => {
    if (!isOrderTrackingOpen || !activeOrder) return;

    const timer = setInterval(() => {
      setTimeLeftSecs(prev => {
        if (prev > 0) return prev - 1;
        setTimeLeftMins(m => {
          if (m > 0) return m - 1;
          return 0;
        });
        return 59;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOrderTrackingOpen, activeOrder]);

  if (!isOrderTrackingOpen || !activeOrder) return null;

  const handleNextStep = () => {
    if (currentStep < 4) {
      const next = currentStep + 1;
      setCurrentStep(next);
      if (next === 2) {
        showToast('Fresh produce packed & inspected by Dark Store supervisor', 'info');
      } else if (next === 3) {
        showToast('Delivery partner Vikram picked up order and is on the way.', 'info');
      } else if (next === 4) {
        showToast('Order delivered successfully. Enjoy your fresh produce.', 'success');
        try {
          confetti({
            particleCount: 100,
            spread: 90,
            origin: { y: 0.5 }
          });
        } catch (e) {}
      }
    }
  };

  const getRiderPositionPercent = () => {
    switch (currentStep) {
      case 1: return 18;
      case 2: return 35;
      case 3: return 68;
      case 4: return 90;
      default: return 18;
    }
  };

  return (
    <div className="modal-overlay" onClick={() => setIsOrderTrackingOpen(false)}>
      <div 
        className="modal-content-card"
        style={{ maxWidth: '620px' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Hero ETA Header */}
        <div className="tracking-header-hero">
          <button 
            style={{ 
              position: 'absolute', 
              right: '16px', 
              top: '16px', 
              background: 'rgba(255, 255, 255, 0.2)', 
              color: '#ffffff',
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onClick={() => setIsOrderTrackingOpen(false)}
          >
            <X size={18} />
          </button>

          <span style={{ fontSize: '0.85rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.9 }}>
            {currentStep === 4 ? 'ORDER DELIVERED' : '10-MINUTE EXPRESS DELIVERY'}
          </span>
          <div className="eta-large-text">
            {currentStep === 4 ? 'Delivered!' : `Arriving in ${timeLeftMins}m ${timeLeftSecs < 10 ? '0' : ''}${timeLeftSecs}s`}
          </div>
          <span style={{ fontSize: '0.85rem', opacity: 0.9 }}>
            Order ID: <strong>{activeOrder.orderId}</strong> • {activeOrder.items?.length || 0} Items
          </span>
        </div>

        {/* Modal Body */}
        <div className="modal-body">
          {/* Simulated Map Visual */}
          <div className="live-map-sim">
            {/* Road */}
            <div className="road-path" />
            <div className="road-dash-line" />

            {/* Dark Store Marker */}
            <div className="map-marker store">
              <div style={{
                background: '#1e293b',
                color: '#ffffff',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
              }}>
                <Store size={18} />
              </div>
              <span className="marker-label">Dark Store</span>
            </div>

            {/* Moving Rider Marker */}
            <div 
              className="map-marker rider" 
              style={{ left: `${getRiderPositionPercent()}%` }}
            >
              <div className="rider-scooter-icon">
                <Bike size={22} />
              </div>
              <span className="marker-label">
                {currentStep === 4 ? 'Arrived' : 'Vikram (Rider)'}
              </span>
            </div>

            {/* Home Marker */}
            <div className="map-marker home">
              <div style={{
                background: '#0c831f',
                color: '#ffffff',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
              }}>
                <MapPin size={18} />
              </div>
              <span className="marker-label">Your Location</span>
            </div>
          </div>

          {/* Rider Details Card */}
          <div className="rider-contact-card">
            <div className="rider-info-left">
              <img 
                src={activeOrder.rider.avatar} 
                alt={activeOrder.rider.name} 
                className="rider-avatar" 
              />
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#1e293b' }}>
                    {activeOrder.rider.name}
                  </span>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, background: '#fef08a', padding: '1px 6px', borderRadius: '4px', color: '#854d0e' }}>
                    {activeOrder.rider.rating}
                  </span>
                </div>
                <span style={{ fontSize: '0.74rem', color: '#64748b', display: 'block' }}>
                  {activeOrder.rider.vehicle}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div className="otp-box">
                <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#92400e', display: 'block', textTransform: 'uppercase' }}>Delivery OTP</span>
                <span className="otp-num">{activeOrder.otp}</span>
              </div>

              <button 
                style={{
                  background: '#0c831f',
                  color: '#ffffff',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 10px rgba(12, 131, 31, 0.3)'
                }}
                onClick={() => showToast(`Calling rider ${activeOrder.rider.name} (${activeOrder.rider.phone})...`, 'info')}
                title="Call Delivery Partner"
              >
                <Phone size={18} />
              </button>
            </div>
          </div>

          {/* Timeline Stages */}
          <div className="timeline-stages-box">
            {/* Step 1 */}
            <div className={`stage-step-item ${currentStep >= 1 ? (currentStep === 1 ? 'active' : 'completed') : ''}`}>
              <div className="stage-icon-circle">
                {currentStep > 1 ? <CheckCircle2 size={20} /> : <Store size={18} />}
              </div>
              <div className="stage-step-text">
                <span className="stage-title">Order Confirmed & Sent to Dark Store</span>
                <span className="stage-desc">Items assigned to HSR Layout Hub</span>
              </div>
            </div>

            {/* Step 2 */}
            <div className={`stage-step-item ${currentStep >= 2 ? (currentStep === 2 ? 'active' : 'completed') : ''}`}>
              <div className="stage-icon-circle">
                {currentStep > 2 ? <CheckCircle2 size={20} /> : <PackageCheck size={18} />}
              </div>
              <div className="stage-step-text">
                <span className="stage-title">Packed & Quality Verified</span>
                <span className="stage-desc">Cold-chain insulated bags for leafy greens & dairy</span>
              </div>
            </div>

            {/* Step 3 */}
            <div className={`stage-step-item ${currentStep >= 3 ? (currentStep === 3 ? 'active' : 'completed') : ''}`}>
              <div className="stage-icon-circle">
                {currentStep > 3 ? <CheckCircle2 size={20} /> : <Bike size={18} />}
              </div>
              <div className="stage-step-text">
                <span className="stage-title">Out for Delivery</span>
                <span className="stage-desc">Rider on route to your location (1.2 km away)</span>
              </div>
            </div>

            {/* Step 4 */}
            <div className={`stage-step-item ${currentStep >= 4 ? 'completed' : ''}`}>
              <div className="stage-icon-circle">
                <CheckCircle2 size={20} />
              </div>
              <div className="stage-step-text">
                <span className="stage-title">Delivered at Door</span>
                <span className="stage-desc">Contactless delivery at {activeOrder.deliveryAddress?.street}</span>
              </div>
            </div>
          </div>

          {/* Interactive Simulation Controls Bar */}
          <div style={{
            background: '#f8fafc',
            border: '1px dashed #cbd5e1',
            padding: '12px 16px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <span style={{ fontSize: '0.82rem', color: '#475569', fontWeight: 600 }}>
              Live Delivery Simulator:
            </span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button 
                style={{
                  background: '#0c831f',
                  color: '#ffffff',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  padding: '6px 12px',
                  borderRadius: '6px'
                }}
                onClick={handleNextStep}
                disabled={currentStep >= 4}
              >
                {currentStep >= 4 ? 'Delivered' : 'Advance Stage'}
              </button>

              <button 
                style={{
                  background: '#e2e8f0',
                  color: '#334155',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  padding: '6px 12px',
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
                onClick={() => {
                  setCurrentStep(1);
                  setTimeLeftMins(9);
                  setTimeLeftSecs(45);
                  showToast('Simulation reset to Stage 1', 'info');
                }}
              >
                <RotateCcw size={14} />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Order Items Recap */}
          <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#334155', display: 'block', marginBottom: '8px' }}>
              Items in this shipment ({activeOrder.items?.length})
            </span>
            <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '4px' }}>
              {activeOrder.items?.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#ffffff', padding: '6px 10px', borderRadius: '8px', border: '1px solid #e2e8f0', flexShrink: 0 }}>
                  <img src={item.product.image} alt={item.product.name} style={{ width: '32px', height: '32px', borderRadius: '6px', objectFit: 'cover' }} />
                  <div>
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, display: 'block', maxWidth: '120px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {item.product.name}
                    </span>
                    <span style={{ fontSize: '0.7rem', color: '#64748b' }}>
                      Qty: {item.quantity} • ₹{item.product.options[item.optionIndex].price * item.quantity}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
