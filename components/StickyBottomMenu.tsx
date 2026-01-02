
import React, { useState, useEffect, useCallback } from 'react';

interface StickyBottomMenuProps {
  visible: boolean;
}

export const StickyBottomMenu: React.FC<StickyBottomMenuProps> = React.memo(({ visible }) => {
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const demoSection = document.getElementById('demo');
      const auditSection = document.getElementById('audit');

      if (auditSection && scrollY >= auditSection.offsetTop - 400) {
        setActiveTab('audit');
      } else if (demoSection && scrollY >= demoSection.offsetTop - 400) {
        setActiveTab('demo');
      } else {
        setActiveTab('home');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  }, []);

  return (
    <div className={`pill-nav-container ${visible ? 'visible' : ''}`}>
      <nav className="pill-nav-glass">
        <button 
          onClick={() => scrollTo('home')}
          className={`pill-btn ${activeTab === 'home' ? 'active' : ''}`}
        >
          Accueil
        </button>
        <div className="w-[1px] h-4 bg-white/10 mx-1"></div>
        <button 
          onClick={() => scrollTo('demo')}
          className={`pill-btn ${activeTab === 'demo' ? 'active' : ''}`}
        >
          Démo
        </button>
        <div className="w-[1px] h-4 bg-white/10 mx-1"></div>
        <button 
          onClick={() => scrollTo('audit')}
          className={`pill-btn ${activeTab === 'audit' ? 'active' : ''}`}
        >
          Audit
        </button>
      </nav>
    </div>
  );
});
