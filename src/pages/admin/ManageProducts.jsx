import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';

export default function ManageProducts() {
  const { products, addProduct, updateProduct, deleteProduct } = useAppContext();
  const empty = { name: '', type: 'insurance', description: '', premium: 0, termYears: 5, rate: 5 };
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);

  const submit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateProduct(editingId, form);
    } else {
      addProduct(form);
    }
    setForm(empty);
    setEditingId(null);
  };

  const startEdit = (p) => {
    setEditingId(p.id);
    setForm({ name: p.name, type: p.type, description: p.description || '', premium: p.premium || 0, termYears: p.termYears || 5, rate: p.rate || 0 });
  };

  const handleDelete = (id) => {
    if (confirm('Delete this product?')) deleteProduct(id);
  };

  return (
    <div className="page">
      <h2>Manage Products</h2>
      <form onSubmit={submit} className="manage-form">
        <label>
          Name
          <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
        </label>
        <label>
          Type
          <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
            <option value="insurance">Insurance</option>
            <option value="mutualFund">Mutual Fund</option>
            <option value="scheme">Scheme</option>
          </select>
        </label>
        <label>
          Description
          <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
        </label>
        <label>
          Premium
          <input type="number" value={form.premium} onChange={e => setForm(f => ({ ...f, premium: Number(e.target.value) }))} />
        </label>
        <label>
          Term (years)
          <input type="number" value={form.termYears} onChange={e => setForm(f => ({ ...f, termYears: Number(e.target.value) }))} />
        </label>
        <label>
          Rate (%)
          <input type="number" step="0.1" value={form.rate} onChange={e => setForm(f => ({ ...f, rate: Number(e.target.value) }))} />
        </label>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-primary" type="submit">{editingId ? 'Save Changes' : 'Add Product'}</button>
          {editingId && <button type="button" className="btn" onClick={() => { setEditingId(null); setForm(empty); }}>Cancel</button>}
        </div>
      </form>

      <h3>Existing Products</h3>
      <div className="products-grid">
        {products.map(p => (
          <div key={p.id} className="product-card">
            <h4>{p.name}</h4>
            <p>{p.description}</p>
            <p><strong>Rate:</strong> {p.rate}%</p>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-outline" onClick={() => startEdit(p)}>Edit</button>
              <button className="btn btn-danger" onClick={() => handleDelete(p.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
