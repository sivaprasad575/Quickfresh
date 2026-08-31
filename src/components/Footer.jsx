import React from 'react';
import { 
  ShieldCheck, 
  Zap, 
  Clock, 
  Sparkles, 
  Leaf, 
  HeartHandshake,
  ShoppingBag,
  Award
} from 'lucide-react';

export const Footer = () => {
  return (
    <footer style={{ background: '#ffffff', borderTop: '1px solid #e2e8f0', marginTop: '60px' }}>
      {/* Trust & Guarantee Highlights */}
      <div style={{ maxWidth: '1360px', margin: '0 auto', padding: '40px 24px 20px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '24px',
          paddingBottom: '36px',
          borderBottom: '1px solid #f1f5f9'
        }}>
          {/* Card 1 */}
          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              background: '#e8f5e9',
              color: '#0c831f',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <Zap size={22} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#1e293b', marginBottom: '4px' }}>
                10-Minute Instant Delivery
              </h4>
              <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0 }}>
                High-density dark stores located within 1.5 km of your locality.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              background: '#f0fdf4',
              color: '#16a34a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <Leaf size={22} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#1e293b', marginBottom: '4px' }}>
                Direct Farm-to-Fork
              </h4>
              <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0 }}>
                Harvested every morning at 5 AM from certified polyhouse farms.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              background: '#fff8e1',
              color: '#f59e0b',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <Award size={22} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#1e293b', marginBottom: '4px' }}>
                Pesticide & Freshness Tested
              </h4>
              <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0 }}>
                Multi-point digital quality check and cold-chain temperature preservation.
              </p>
            </div>
          </div>

          {/* Card 4 */}
          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              background: '#e0f2fe',
              color: '#0284c7',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <HeartHandshake size={22} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#1e293b', marginBottom: '4px' }}>
                No-Questions Refund
              </h4>
              <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0 }}>
                Not 100% satisfied with freshness? Instant replacement or refund in 2 mins.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Brand Bottom */}
        <div style={{
          padding: '24px 0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          fontSize: '0.85rem',
          color: '#64748b'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '28px',
              height: '28px',
              borderRadius: '8px',
              background: '#0c831f',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <ShoppingBag size={16} />
            </div>
            <span style={{ fontWeight: 800, color: '#0f172a' }}>QuickFresh</span>
            <span>• 10-Minute Fresh Produce & Groceries Pilot</span>
          </div>

          <div>
            <span>© 2026 QuickFresh Inc. • 10-Minute Instant Grocery & Fresh Produce</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
