import React, { createContext, useContext, useEffect, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [products, setProducts] = useState(() => {
    try {
      const raw = localStorage.getItem('products');
      return raw ? JSON.parse(raw) : sampleProducts();
    } catch (e) {
      return sampleProducts();
    }
  });

  const [applications, setApplications] = useState(() => {
    try {
      const raw = localStorage.getItem('applications');
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('products', JSON.stringify(products));
    } catch (e) { }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem('applications', JSON.stringify(applications));
    } catch (e) { }
  }, [applications]);

  const addProduct = (p) => {
    setProducts(prev => [{ ...p, id: Date.now().toString() }, ...prev]);
  };

  const updateProduct = (id, patch) => {
    setProducts(prev => prev.map(r => (r.id === id ? { ...r, ...patch } : r)));
  };

  const deleteProduct = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const applyForProduct = (application) => {
    setApplications(prev => [{ ...application, id: Date.now().toString(), createdAt: new Date().toISOString() }, ...prev]);
  };

  const getProductById = (id) => products.find(p => p.id === id);

  return (
    <AppContext.Provider value={{ products, addProduct, updateProduct, deleteProduct, applications, applyForProduct, getProductById }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used inside AppProvider');
  return ctx;
}

function sampleProducts() {
  return [
    {
      id: 'p1',
      type: 'insurance',
      name: 'SafeLife Insurance Plan',
      description: 'A simple endowment plan with steady returns and life coverage for individuals seeking stability.',
      premium: 5000,
      termYears: 10,
      rate: 4.5
    },
    {
      id: 'p2',
      type: 'insurance',
      name: 'ShieldMax Term Plan',
      description: 'High-coverage term insurance for maximum protection of your family at an affordable premium.',
      premium: 8000,
      termYears: 20,
      rate: 6.0
    },
    {
      id: 'p3',
      type: 'insurance',
      name: 'FamilyCare Health Plan',
      description: 'Comprehensive family health insurance covering hospitalisation, critical illness, and wellness benefits.',
      premium: 12000,
      termYears: 5,
      rate: 5.2
    },
    {
      id: 'p7',
      type: 'insurance',
      name: 'RetireEase Pension Plan',
      description: 'A long-term pension scheme ensuring a steady monthly income post-retirement with guaranteed payouts.',
      premium: 6000,
      termYears: 25,
      rate: 7.0
    },
    {
      id: 'p8',
      type: 'insurance',
      name: 'CriticalShield Plan',
      description: 'Covers 40+ critical illnesses including cancer, stroke, and heart disease with a lump-sum benefit on diagnosis.',
      premium: 9500,
      termYears: 15,
      rate: 5.8
    },
    {
      id: 'p4',
      type: 'mutualFund',
      name: 'Growth Fund A',
      description: 'Equity-oriented mutual fund aiming long-term growth with diversified large-cap holdings.',
      premium: 10000,
      termYears: 5,
      rate: 8.0
    },
    {
      id: 'p5',
      type: 'mutualFund',
      name: 'Balanced Horizon Fund',
      description: 'A balanced hybrid fund blending equity and debt for moderate risk-adjusted returns over time.',
      premium: 7500,
      termYears: 7,
      rate: 7.2
    },
    {
      id: 'p6',
      type: 'mutualFund',
      name: 'BlueStar Tech Fund',
      description: 'Sector fund focused on high-growth technology companies across domestic and global markets.',
      premium: 15000,
      termYears: 3,
      rate: 11.5
    },
  ];
}

export default AppContext;
