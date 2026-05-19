import React from 'react';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#0a0a0a',
      color: '#ffffff',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '0 24px',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <h1 style={{
        fontSize: '4rem',
        fontWeight: '800',
        letterSpacing: '-0.05em',
        margin: '0 0 16px 0',
        background: 'linear-gradient(to bottom, #ffffff, #a3a3a3)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
      }}>
        PricePilot AI
      </h1>
      <p style={{
        marginTop: '0',
        color: '#a3a3a3',
        fontSize: '1.25rem',
        textAlign: 'center',
        maxWidth: '42rem',
        fontWeight: '300',
        lineHeight: '1.6'
      }}>
        The futuristic AI shopping companion optimizing purchasing power across Takealot, Checkers Sixty60, Woolworths, and Amazon ZA.
      </p>
      
      {/* Interactive Linked Button Mapping */}
      <Link href="/dashboard" style={{ textDecoration: 'none' }}>
        <button style={{
          marginTop: '32px',
          padding: '12px 32px',
          backgroundColor: '#2563eb',
          color: '#ffffff',
          border: 'none',
          borderRadius: '9999px',
          fontSize: '1rem',
          fontWeight: '500',
          cursor: 'pointer',
          boxShadow: '0 10px 15px -3px rgba(37, 99, 235, 0.3)',
          transition: 'transform 0.2s ease'
        }}>
          Launch Web App
        </button>
      </Link>
    </div>
  );
}
