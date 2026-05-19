'use client';
import React, { useState, useEffect } from 'react';

interface ProductListing {
  id: string;
  title: string;
  price: number;
  store: string;
  eta: string;
  stock: string;
  url: string;
}

export default function Dashboard() {
  const [listings, setListings] = useState<ProductListing[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await fetch('/api/products');
        if (res.ok) {
          const data = await res.json();
          setListings(data);
        }
      } catch (err) {
        console.error("Error connecting to retail API node:", err);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  const filteredListings = listings.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.store.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb', color: '#111827', fontFamily: 'system-ui, sans-serif', padding: '40px 24px' }}>
      
      {/* Header Matrix */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', borderBottom: '1px solid #e5e7eb', paddingBottom: '20px', marginBottom: '40px' }}>
        <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '700', color: '#111827' }}>PricePilot Core Console</h2>
        <p style={{ margin: '4px 0 0 0', color: '#4b5563', fontSize: '0.85rem' }}>Dynamic Multistore Index Engine</p>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px' }}>
        
        {/* Main Aggregator Engine View */}
        <div>
          {/* Active Search Input */}
          <input 
            type="text" 
            placeholder="Search 100+ live items or stores (e.g., Samsung, Takealot, Nike)..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ 
              width: '100%', 
              padding: '16px', 
              backgroundColor: '#ffffff', 
              border: '1px solid #d1d5db', 
              borderRadius: '12px', 
              color: '#111827', 
              fontSize: '1rem', 
              marginBottom: '24px', 
              boxSizing: 'border-box',
              outline: 'none',
              boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
            }}
          />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.1rem', margin: 0, color: '#374151' }}>Active System Indexes</h3>
            <span style={{ color: '#6b7280', fontSize: '0.85rem' }}>Showing {filteredListings.length} results</span>
          </div>
          
          {loading ? (
            <p style={{ color: '#4b5563' }}>Booting data streams...</p>
          ) : filteredListings.length === 0 ? (
            <div style={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb', padding: '40px', borderRadius: '16px', textAlign: 'center' }}>
              <p style={{ color: '#6b7280', margin: 0 }}>No active store vectors found matching "{searchQuery}"</p>
            </div>
          ) : (
            <div style={{ maxHeight: '70vh', overflowY: 'auto', paddingRight: '8px' }}>
              {filteredListings.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#ffffff', border: '1px solid #e5e7eb', padding: '20px', borderRadius: '16px', marginBottom: '12px', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.05)' }}>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '1rem', color: '#111827', fontWeight: '600' }}>{item.title}</h4>
                    <p style={{ margin: '4px 0 0 0', color: '#4b5563', fontSize: '0.85rem' }}>
                      <span style={{ color: '#2563eb', fontWeight: '600' }}>{item.store}</span> • Delivery: {item.eta}
                    </p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ backgroundColor: '#f3f4f6', color: '#374151', border: '1px solid #d1d5db', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: '700' }}>
                      {item.stock}
                    </span>
                    <p style={{ margin: '8px 0 0 0', fontSize: '1.25rem', fontWeight: '700', color: '#111827' }}>
                      R {item.price.toLocaleString('en-ZA')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* AI Radar Stats Panel */}
        <div style={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '24px', padding: '24px', height: 'fit-content', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.05)' }}>
          <h3 style={{ margin: '0 0 8px 0', fontSize: '1.1rem', color: '#111827' }}>AI Copilot Radar</h3>
          <p style={{ color: '#4b5563', fontSize: '0.85rem', lineHeight: '1.5', margin: '0 0 20px 0' }}>Evaluating multi-store indices for structural price variations.</p>
          <div style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', padding: '16px', borderRadius: '12px', fontSize: '0.85rem', color: '#166534', lineHeight: '1.4' }}>
            ✨ <strong>Search Active:</strong> System indexing is online. Type any keyword into the control terminal to sort across simulated platforms instantly.
          </div>
        </div>

      </div>
    </div>
  );
}
