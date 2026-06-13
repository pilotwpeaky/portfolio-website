import React from 'react';

export default function App() {
  const brands = ['Groww', 'Upstox', 'Google India', 'YouTube'];
  
  return (
    <div style={{ 
      backgroundColor: '#FFFFFF', 
      color: '#004BA0', 
      fontFamily: 'Inter, sans-serif',
      margin: 0,
      padding: 0
    }}>
      {/* Hero Section */}
      <section style={{ 
        height: '100vh', 
        display: 'flex', 
        flexDirection: 'column',
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '0 20px',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '4rem', fontWeight: 'bold', margin: 0 }}>Lorem Ipsum</h1>
        <p style={{ fontSize: '1.2rem', marginTop: '20px' }}>Placeholder for your bold typography hero content.</p>
      </section>

      {/* Brands Section */}
      <section style={{ 
        minHeight: '100vh',
        padding: '100px 20px',
        backgroundColor: '#004BA0',
        color: '#FFFFFF'
      }}>
        <h2 style={{ 
          fontSize: '3rem', 
          fontWeight: 'bold', 
          color: '#E73895',
          marginBottom: '40px'
        }}>Brands I've worked with</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
          {brands.map(brand => (
            <div key={brand} style={{ 
              fontSize: '2rem', 
              padding: '20px', 
              border: '2px solid #9C1D6E',
              borderRadius: '8px'
            }}>
              {brand}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
