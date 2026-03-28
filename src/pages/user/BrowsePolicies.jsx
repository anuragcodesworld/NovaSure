import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';

const TYPE_META = {
  insurance: { icon: '🛡️', label: 'Insurance', color: '#4f46e5', bg: 'rgba(79,70,229,0.08)' },
  mutualFund: { icon: '📈', label: 'Mutual Fund', color: '#0891b2', bg: 'rgba(8,145,178,0.08)' },
};

function getStars(rate) {
  if (rate >= 8) return '★★★★★';
  if (rate >= 6) return '★★★★☆';
  if (rate >= 4) return '★★★☆☆';
  return '★★☆☆☆';
}

export default function BrowsePolicies() {
  const { products } = useAppContext();
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? products : products.filter(p => p.type === filter);

  return (
    <div style={{ width: '100%', maxWidth: '1100px', margin: '0 auto', padding: '2rem 1rem' }}>

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <h2 style={{ fontSize: '2.2rem', margin: '0 0 0.5rem' }}>Available Plans &amp; Schemes</h2>
        <p style={{ color: 'var(--color-muted)', fontSize: '1.05rem' }}>
          Explore our curated range of financial products tailored to your goals.
        </p>
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', marginBottom: '2rem' }}>
        {['all', 'insurance', 'mutualFund'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '0.45rem 1.2rem',
              borderRadius: '999px',
              border: '1px solid',
              borderColor: filter === f ? 'var(--color-primary)' : 'var(--color-border)',
              background: filter === f ? 'var(--color-primary)' : 'transparent',
              color: filter === f ? '#fff' : 'var(--color-text)',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.88rem',
              transition: 'all 0.2s',
            }}
          >
            {f === 'all' ? '🗂 All' : f === 'insurance' ? '🛡️ Insurance' : '📈 Mutual Funds'}
          </button>
        ))}
      </div>

      {/* Cards grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '1.5rem',
      }}>
        {filtered.map(p => {
          const meta = TYPE_META[p.type] || TYPE_META.insurance;
          return (
            <div key={p.id} style={{
              background: '#fff',
              border: '1px solid rgba(15,23,42,0.08)',
              borderRadius: '18px',
              padding: '1.75rem',
              boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(79,70,229,0.12)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.06)'; }}
            >
              {/* Type badge */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{
                  background: meta.bg,
                  color: meta.color,
                  padding: '0.3rem 0.8rem',
                  borderRadius: '999px',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                }}>
                  {meta.icon} {meta.label}
                </span>
                <span style={{ fontSize: '1rem', color: '#f59e0b', letterSpacing: '2px' }}>
                  {getStars(p.rate)}
                </span>
              </div>

              {/* Name & description */}
              <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 700 }}>{p.name}</h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-muted)', lineHeight: 1.5 }}>
                {p.description}
              </p>

              {/* Stats row */}
              <div style={{ display: 'flex', gap: '1rem', marginTop: '0.25rem' }}>
                {[
                  { label: 'Premium', value: `₹${p.premium.toLocaleString()}` },
                  { label: 'Returns', value: `${p.rate}% p.a.` },
                  { label: 'Term', value: `${p.termYears} yrs` },
                ].map(stat => (
                  <div key={stat.label} style={{
                    flex: 1,
                    background: 'rgba(79,70,229,0.05)',
                    borderRadius: '10px',
                    padding: '0.6rem 0.5rem',
                    textAlign: 'center',
                  }}>
                    <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-primary)' }}>
                      {stat.value}
                    </div>
                    <div style={{ fontSize: '0.7rem', opacity: 0.55, marginTop: '2px' }}>{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <Link
                to={`/policies/${p.id}`}
                style={{
                  display: 'block',
                  marginTop: '0.5rem',
                  padding: '0.75rem',
                  textAlign: 'center',
                  background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
                  color: '#fff',
                  borderRadius: '10px',
                  fontWeight: 600,
                  textDecoration: 'none',
                  fontSize: '0.95rem',
                  transition: 'opacity 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.88'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                View &amp; Apply →
              </Link>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', opacity: 0.5 }}>
          No products found for this filter.
        </div>
      )}
    </div>
  );
}
