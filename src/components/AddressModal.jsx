import React, { useState } from 'react';
import { X, MapPin, Plus, Check, Home, Briefcase, Building } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const AddressModal = () => {
  const { 
    isAddressModalOpen, 
    setIsAddressModalOpen, 
    addresses, 
    setAddresses, 
    selectedAddress, 
    setSelectedAddress,
    showToast 
  } = useCart();

  const [isAddingNew, setIsAddingNew] = useState(false);
  const [newTag, setNewTag] = useState('Home');
  const [street, setStreet] = useState('');
  const [area, setArea] = useState('');
  const [landmark, setLandmark] = useState('');
  const [pincode, setPincode] = useState('');

  if (!isAddressModalOpen) return null;

  const handleSelect = (addr) => {
    setSelectedAddress(addr);
    setIsAddressModalOpen(false);
    showToast(`Delivery address set to ${addr.tag}`, 'info');
  };

  const handleSaveNew = (e) => {
    e.preventDefault();
    if (!street || !area || !pincode) {
      showToast('Please fill in required fields', 'error');
      return;
    }

    const newAddr = {
      id: 'addr-' + Date.now(),
      tag: newTag,
      street,
      area,
      landmark,
      pincode,
      isDefault: false
    };

    setAddresses(prev => [...prev, newAddr]);
    setSelectedAddress(newAddr);
    setIsAddingNew(false);
    setIsAddressModalOpen(false);
    showToast('New delivery location saved!', 'success');
  };

  return (
    <div className="modal-overlay" onClick={() => setIsAddressModalOpen(false)}>
      <div 
        className="modal-content-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MapPin size={18} color="#0c831f" />
            <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }}>Choose Delivery Location</h2>
          </div>
          <button 
            className="cart-close-btn"
            onClick={() => setIsAddressModalOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="modal-body">
          {!isAddingNew ? (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {addresses.map((addr) => {
                  const isSelected = selectedAddress?.id === addr.id;
                  return (
                    <div 
                      key={addr.id}
                      style={{
                        padding: '14px',
                        borderRadius: '12px',
                        border: isSelected ? '2px solid #0c831f' : '1px solid #e2e8f0',
                        background: isSelected ? '#f0fdf4' : '#ffffff',
                        display: 'flex',
                        alignItems: 'flex-start',
                        justifyContent: 'space-between',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}
                      onClick={() => handleSelect(addr)}
                    >
                      <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                        <div style={{
                          width: '36px',
                          height: '36px',
                          borderRadius: '8px',
                          background: isSelected ? '#e8f5e9' : '#f1f5f9',
                          color: isSelected ? '#0c831f' : '#64748b',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}>
                          {addr.tag === 'Home' ? <Home size={18} /> : (addr.tag === 'Work' ? <Briefcase size={18} /> : <Building size={18} />)}
                        </div>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#1e293b' }}>
                              {addr.tag}
                            </span>
                            {isSelected && (
                              <span style={{ fontSize: '0.7rem', fontWeight: 800, background: '#0c831f', color: '#ffffff', padding: '1px 6px', borderRadius: '4px' }}>
                                Active
                              </span>
                            )}
                          </div>
                          <p style={{ fontSize: '0.82rem', color: '#475569', margin: '3px 0 0', lineHeight: 1.3 }}>
                            {addr.street}, {addr.area}
                          </p>
                          <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                            PIN: {addr.pincode} {addr.landmark ? `• Landmark: ${addr.landmark}` : ''}
                          </span>
                        </div>
                      </div>

                      <div style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        border: isSelected ? '6px solid #0c831f' : '2px solid #cbd5e1',
                        flexShrink: 0
                      }} />
                    </div>
                  );
                })}
              </div>

              <button 
                style={{
                  padding: '12px',
                  borderRadius: '10px',
                  border: '1.5px dashed #0c831f',
                  color: '#0c831f',
                  fontWeight: 800,
                  fontSize: '0.88rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  background: '#f0fdf4'
                }}
                onClick={() => setIsAddingNew(true)}
              >
                <Plus size={18} />
                <span>Add New Delivery Address</span>
              </button>
            </>
          ) : (
            <form onSubmit={handleSaveNew} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {/* Tag selector */}
              <div>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '6px' }}>
                  Save address as:
                </span>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {['Home', 'Work', 'Other'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      style={{
                        padding: '6px 14px',
                        borderRadius: '8px',
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        border: newTag === t ? '2px solid #0c831f' : '1px solid #cbd5e1',
                        background: newTag === t ? '#e8f5e9' : '#ffffff',
                        color: newTag === t ? '#0c831f' : '#334155'
                      }}
                      onClick={() => setNewTag(t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                  House / Flat / Block No. & Street *
                </span>
                <input
                  type="text"
                  placeholder="e.g. Flat 302, Palm Meadows, 5th Cross"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                  required
                />
              </div>

              <div>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                  Area / Locality *
                </span>
                <input
                  type="text"
                  placeholder="e.g. Indiranagar, 100 Feet Road"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                    Pincode *
                  </span>
                  <input
                    type="text"
                    placeholder="e.g. 560038"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                    required
                  />
                </div>
                <div>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                    Landmark (Optional)
                  </span>
                  <input
                    type="text"
                    placeholder="e.g. Near Metro Station"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button
                  type="button"
                  style={{ flex: 1, padding: '10px', borderRadius: '8px', background: '#f1f5f9', color: '#334155', fontWeight: 700 }}
                  onClick={() => setIsAddingNew(false)}
                >
                  Back
                </button>
                <button
                  type="submit"
                  style={{ flex: 2, padding: '10px', borderRadius: '8px', background: '#0c831f', color: '#ffffff', fontWeight: 800 }}
                >
                  Save & Deliver Here
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
