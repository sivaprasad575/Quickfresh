import React, { useState } from 'react';
import { 
  X, 
  Smartphone, 
  Mail, 
  Lock, 
  User, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2,
  KeyRound
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export const AuthModal = () => {
  const { 
    isLoginModalOpen, 
    setIsLoginModalOpen, 
    loginUser, 
    showToast 
  } = useCart();

  const [authMode, setAuthMode] = useState('phone'); // 'phone' | 'email'
  const [phoneStep, setPhoneStep] = useState('enter_phone'); // 'enter_phone' | 'enter_otp'
  
  // Phone form
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');

  // Email form
  const [isSignUp, setIsSignUp] = useState(false);
  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (!isLoginModalOpen) return null;

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (!phoneNumber || phoneNumber.length < 10) {
      showToast('Please enter a valid 10-digit mobile number', 'error');
      return;
    }

    const mockOtp = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(mockOtp);
    setPhoneStep('enter_otp');
    showToast(`OTP sent to +91 ${phoneNumber} (Use: ${mockOtp})`, 'info');
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (!otpCode || otpCode.length < 4) {
      showToast('Please enter the 4-digit OTP', 'error');
      return;
    }

    if (otpCode !== generatedOtp && otpCode !== '1234') {
      showToast('Invalid OTP. Please try again.', 'error');
      return;
    }

    loginUser({
      name: userName.trim() || `User ${phoneNumber.slice(-4)}`,
      phone: `+91 ${phoneNumber}`,
      email: `${phoneNumber}@quickfresh.in`,
      isLoggedIn: true
    });
  };

  const handleEmailAuth = (e) => {
    e.preventDefault();
    if (!email || !password) {
      showToast('Please enter your email and password', 'error');
      return;
    }

    loginUser({
      name: userName.trim() || email.split('@')[0],
      email: email.trim(),
      phone: '+91 98765 43210',
      isLoggedIn: true
    });
  };

  const handleGoogleLogin = () => {
    loginUser({
      name: 'Google User',
      email: 'user@gmail.com',
      phone: '+91 98765 00000',
      isLoggedIn: true
    });
  };

  return (
    <div className="modal-overlay" onClick={() => setIsLoginModalOpen(false)}>
      <div 
        className="modal-content-card"
        style={{ maxWidth: '460px' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <User size={20} color="#0c831f" />
            <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }}>
              {authMode === 'phone' ? (phoneStep === 'enter_otp' ? 'Verify OTP' : 'Login / Register') : (isSignUp ? 'Create Account' : 'Welcome Back')}
            </h2>
          </div>
          <button 
            className="cart-close-btn"
            onClick={() => setIsLoginModalOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="modal-body">
          {/* Benefits Banner */}
          <div style={{
            background: '#f0fdf4',
            border: '1px solid #bbf7d0',
            padding: '12px 14px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <Sparkles size={20} color="#16a34a" style={{ flexShrink: 0 }} />
            <div style={{ fontSize: '0.8rem', color: '#166534' }}>
              <strong>Log in for faster 10-min delivery</strong>, saved addresses, and exclusive member discounts.
            </div>
          </div>

          {/* Mode Switcher */}
          <div style={{ display: 'flex', background: '#f1f5f9', padding: '4px', borderRadius: '10px' }}>
            <button
              type="button"
              style={{
                flex: 1,
                padding: '8px',
                borderRadius: '8px',
                fontSize: '0.85rem',
                fontWeight: 700,
                background: authMode === 'phone' ? '#ffffff' : 'transparent',
                color: authMode === 'phone' ? '#0c831f' : '#64748b',
                boxShadow: authMode === 'phone' ? '0 2px 6px rgba(0,0,0,0.06)' : 'none'
              }}
              onClick={() => {
                setAuthMode('phone');
                setPhoneStep('enter_phone');
              }}
            >
              Mobile OTP
            </button>
            <button
              type="button"
              style={{
                flex: 1,
                padding: '8px',
                borderRadius: '8px',
                fontSize: '0.85rem',
                fontWeight: 700,
                background: authMode === 'email' ? '#ffffff' : 'transparent',
                color: authMode === 'email' ? '#0c831f' : '#64748b',
                boxShadow: authMode === 'email' ? '0 2px 6px rgba(0,0,0,0.06)' : 'none'
              }}
              onClick={() => setAuthMode('email')}
            >
              Email & Password
            </button>
          </div>

          {/* Phone OTP Flow */}
          {authMode === 'phone' && (
            <div>
              {phoneStep === 'enter_phone' ? (
                <form onSubmit={handleSendOtp} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '6px' }}>
                      Your Name (Optional)
                    </label>
                    <div style={{ position: 'relative' }}>
                      <User size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                      <input
                        type="text"
                        placeholder="e.g. Siva Kumar"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        style={{ width: '100%', padding: '10px 12px 10px 38px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '6px' }}>
                      Mobile Number *
                    </label>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <div style={{
                        padding: '10px 12px',
                        background: '#f1f5f9',
                        borderRadius: '8px',
                        border: '1px solid #cbd5e1',
                        fontSize: '0.88rem',
                        fontWeight: 700,
                        color: '#334155'
                      }}>
                        +91
                      </div>
                      <input
                        type="tel"
                        maxLength="10"
                        placeholder="10-digit mobile number"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                        style={{ flex: 1, padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                        required
                        autoFocus
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="cart-cta-btn"
                    style={{ width: '100%', padding: '14px', justifyContent: 'center', marginTop: '6px' }}
                  >
                    <span>Continue with OTP</span>
                    <ArrowRight size={18} />
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div style={{ textAlign: 'center', margin: '4px 0 10px' }}>
                    <p style={{ fontSize: '0.85rem', color: '#64748b' }}>
                      Enter 4-digit code sent to <strong>+91 {phoneNumber}</strong>
                    </p>
                    {generatedOtp && (
                      <span style={{ fontSize: '0.78rem', color: '#0c831f', fontWeight: 700, background: '#e8f5e9', padding: '2px 8px', borderRadius: '4px' }}>
                        Demo OTP: {generatedOtp}
                      </span>
                    )}
                  </div>

                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '6px' }}>
                      4-Digit OTP Code
                    </label>
                    <div style={{ position: 'relative' }}>
                      <KeyRound size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                      <input
                        type="text"
                        maxLength="4"
                        placeholder="Enter 4-digit OTP"
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '12px 12px 12px 38px',
                          borderRadius: '8px',
                          border: '1.5px solid #0c831f',
                          fontSize: '1.1rem',
                          fontWeight: 800,
                          letterSpacing: '4px'
                        }}
                        required
                        autoFocus
                      />
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                      type="button"
                      style={{ flex: 1, padding: '10px', borderRadius: '8px', background: '#f1f5f9', color: '#334155', fontWeight: 700, fontSize: '0.82rem' }}
                      onClick={() => setPhoneStep('enter_phone')}
                    >
                      Change Number
                    </button>
                    <button
                      type="submit"
                      className="cart-cta-btn"
                      style={{ flex: 2, padding: '12px', justifyContent: 'center' }}
                    >
                      <span>Verify & Login</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* Email & Password Flow */}
          {authMode === 'email' && (
            <form onSubmit={handleEmailAuth} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {isSignUp && (
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '6px' }}>
                    Full Name *
                  </label>
                  <div style={{ position: 'relative' }}>
                    <User size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                    <input
                      type="text"
                      placeholder="e.g. Siva Kumar"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      style={{ width: '100%', padding: '10px 12px 10px 38px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                      required
                    />
                  </div>
                </div>
              )}

              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '6px' }}>
                  Email Address *
                </label>
                <div style={{ position: 'relative' }}>
                  <Mail size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                  <input
                    type="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ width: '100%', padding: '10px 12px 10px 38px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                    required
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '6px' }}>
                  Password *
                </label>
                <div style={{ position: 'relative' }}>
                  <Lock size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ width: '100%', padding: '10px 12px 10px 38px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem' }}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="cart-cta-btn"
                style={{ width: '100%', padding: '14px', justifyContent: 'center', marginTop: '6px' }}
              >
                <span>{isSignUp ? 'Create Account' : 'Sign In'}</span>
                <ArrowRight size={18} />
              </button>

              <div style={{ textAlign: 'center', fontSize: '0.82rem', color: '#64748b' }}>
                {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
                <button
                  type="button"
                  style={{ color: '#0c831f', fontWeight: 800 }}
                  onClick={() => setIsSignUp(!isSignUp)}
                >
                  {isSignUp ? 'Sign In' : 'Sign Up'}
                </button>
              </div>
            </form>
          )}

          {/* Social login divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '6px 0' }}>
            <div style={{ flex: 1, height: '1px', background: '#e2e8f0' }} />
            <span style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase' }}>or</span>
            <div style={{ flex: 1, height: '1px', background: '#e2e8f0' }} />
          </div>

          {/* 1-Click Google Login Button */}
          <button
            type="button"
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              background: '#ffffff',
              fontSize: '0.85rem',
              fontWeight: 700,
              color: '#334155',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              transition: 'all 0.2s'
            }}
            onClick={handleGoogleLogin}
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
            </svg>
            <span>Continue with Google</span>
          </button>
        </div>
      </div>
    </div>
  );
};
