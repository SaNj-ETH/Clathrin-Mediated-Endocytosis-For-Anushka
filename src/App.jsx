import React from 'react';
import HeroSection from './components/HeroSection';
import WhatIsCME from './components/WhatIsCME';
import CMEMechanismSection from './components/CMEMechanismSection';
import Interactive3DExplorer from './components/Interactive3DExplorer';
import References from './components/References';

import './index.css';

function App() {
  return (
    <div style={{ width: '100%', position: 'relative' }}>
      <HeroSection />
      <WhatIsCME />
      <CMEMechanismSection />
      <Interactive3DExplorer />
      <References />

      {/* Footer */}
      <footer style={{
        background: 'var(--color-bg-deep)',
        padding: '60px 20px',
        textAlign: 'center',
        borderTop: '1px solid rgba(0, 255, 204, 0.2)'
      }}>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '12px', fontSize: '0.9rem' }}>
          Scientific Visualization of Clathrin-Mediated Endocytosis
        </p>
        <p style={{ color: 'var(--color-primary)', fontSize: '0.8rem' }}>
          Molecular Biology • Cell Biology • Biochemistry
        </p>
        <div style={{
          marginTop: '30px',
          fontSize: '2rem',
          opacity: 0.5
        }}>
          🧬
        </div>
      </footer>
    </div>
  );
}

export default App;
