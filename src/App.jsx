import React from 'react';
import { motion } from 'framer-motion';

export default function App() {
  return (
    <div style={{ backgroundColor: '#FFFFFF', color: '#004BA0', fontFamily: 'sans-serif' }}>
      <section style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <h1>Lorem Ipsum Hero</h1>
      </section>
      <section style={{ padding: '50px' }}>
        <h2 style={{ color: '#9C1D6E' }}>Brands I've worked with</h2>
        <ul style={{ color: '#E73895' }}>
          <li>Groww</li>
          <li>Upstox</li>
          <li>Google India</li>
          <li>YouTube</li>
        </ul>
      </section>
    </div>
  );
}