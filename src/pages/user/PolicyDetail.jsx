import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import Calculator from '../../components/Calculator';

const TYPE_META = {
  insurance: { icon: '🛡️', label: 'Insurance Plan', color: '#4f46e5', bg: 'rgba(79,70,229,0.07)' },
  mutualFund: { icon: '📈', label: 'Mutual Fund', color: '#0891b2', bg: 'rgba(8,145,178,0.07)' },
};

export default function PolicyDetail() {
  const { id } = useParams();
  const { getProductById, applyForProduct } = useAppContext();
  const product = getProductById(id);
  const [applicant, setApplicant] = useState({ name: '', email: '' });
  const [submitted, setSubmitted] = useState(false);

  if (!product) return (
    <div style={{ textAlign: 'center', padding: '4rem', opacity: 0.6 }}>
      <div style={{ fontSize: '3rem' }}>🔍</div>
      <p>Policy not found.</p>
      <Link to="/policies" className="btn btn-outline" style={{ textDecoration: 'none' }}>← Back to Policies</Link>
    </div>
  );

  const meta = TYPE_META[product.type] || TYPE_META.insurance;

  const submit = (e) => {
    e.preventDefault();
    applyForProduct({ productId: product.id, productName: product.name, ...applicant });
    setSubmitted(true);
  };

  return (
    <div style={{ width: '100%', maxWidth: '760px', margin: '0 auto', padding: '2rem 1rem' }}>

      {/* Back link */}
      <Link to="/policies" style={{ textDecoration: 'none', color: 'var(--color-muted)', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', marginBottom: '1.5rem' }}>
        ← Back to Policies
      </Link>

      {/* Policy hero card */}
      <div style={{
        background: '#fff',
        border: '1px solid rgba(15,23,42,0.08)',
        borderRadius: '20px',
        padding: '2rem',
        boxShadow: '0 8px 30px rgba(0,0,0,0.07)',
        marginBottom: '1.5rem',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span style={{
              background: meta.bg, color: meta.color,
              padding: '0.3rem 0.85rem', borderRadius: '999px',
              fontSize: '0.78rem', fontWeight: 700, display: 'inline-block', marginBottom: '0.75rem',
            }}>
              {meta.icon} {meta.label}
            </span>
            <h2 style={{ margin: 0, fontSize: '1.8rem' }}>{product.name}</h2>
            <p style={{ margin: '0.5rem 0 0', color: 'var(--color-muted)', lineHeight: 1.6 }}>
              {product.description}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.75rem', flexWrap: 'wrap' }}>
          {[
            { label: 'Annual Premium', value: `₹${product.premium.toLocaleString()}` },
            { label: 'Expected Returns', value: `${product.rate}% p.a.` },
            { label: 'Policy Term', value: `${product.termYears} Years` },
          ].map(s => (
            <div key={s.label} style={{
              flex: '1 1 140px',
              background: meta.bg,
              borderRadius: '12px',
              padding: '1rem',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: meta.color }}>{s.value}</div>
              <div style={{ fontSize: '0.78rem', opacity: 0.6, marginTop: '4px' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Calculator */}
      <div style={{
        background: '#fff',
        border: '1px solid rgba(15,23,42,0.08)',
        borderRadius: '20px',
        padding: '2rem',
        boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
        marginBottom: '1.5rem',
      }}>
        <Calculator baseAmount={product.premium} rate={product.rate} defaultYears={product.termYears} />
      </div>

      {/* Apply section */}
      <div style={{
        background: '#fff',
        border: '1px solid rgba(15,23,42,0.08)',
        borderRadius: '20px',
        padding: '2rem',
        boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
      }}>
        {submitted ? (
          <div style={{
            textAlign: 'center',
            padding: '2rem',
            background: 'rgba(22,163,74,0.07)',
            borderRadius: '14px',
            border: '1px solid rgba(22,163,74,0.25)',
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🎉</div>
            <h3 style={{ margin: '0 0 0.5rem', color: '#16a34a' }}>Application Submitted!</h3>
            <p style={{ margin: 0, opacity: 0.7 }}>Our team will review your application and get in touch soon.</p>
          </div>
        ) : (
          <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h3 style={{ margin: 0, fontSize: '1.3rem' }}>Apply for this Plan</h3>
            <p style={{ margin: 0, opacity: 0.6, fontSize: '0.9rem' }}>
              Fill in your details below and we'll process your application.
            </p>

            {[
              { key: 'name', label: 'Full Name', type: 'text', placeholder: 'John Doe' },
              { key: 'email', label: 'Email Address', type: 'email', placeholder: 'john@example.com' },
            ].map(field => (
              <label key={field.key} style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontWeight: 600, fontSize: '0.9rem' }}>
                {field.label}
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  value={applicant[field.key]}
                  onChange={e => setApplicant(s => ({ ...s, [field.key]: e.target.value }))}
                  required
                  style={{
                    padding: '0.8rem 1rem',
                    borderRadius: '10px',
                    border: '1px solid rgba(15,23,42,0.15)',
                    fontSize: '1rem',
                    fontFamily: 'inherit',
                    background: '#f8fafc',
                    transition: 'border-color 0.2s',
                    outline: 'none',
                  }}
                />
              </label>
            ))}

            <button type="submit" className="btn btn-primary" style={{ padding: '0.9rem', fontSize: '1rem', marginTop: '0.5rem' }}>
              Submit Application →
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
