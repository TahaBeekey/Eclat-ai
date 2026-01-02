
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ValueProposition } from './components/ValueProposition';
import { Testimonials } from './components/Testimonials';
import { HowItWorks } from './components/HowItWorks';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { StickyBottomMenu } from './components/StickyBottomMenu';
import { RevenueCalculator } from './components/RevenueCalculator';

// Augmenter l'interface JSX pour supporter le custom element ElevenLabs sans écraser les éléments standard
// Fix: Use module augmentation of 'react' to ensure the JSX namespace is merged rather than replaced
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'elevenlabs-convai': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        'agent-id': string;
      };
    }
  }
}

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [showBottomMenu, setShowBottomMenu] = useState(false);
  const [navbarVisible, setNavbarVisible] = useState(true);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          
          // État pour le style "glass" initial (après 20px)
          setScrolled(scrollY > 20);
          
          // Masquer la navbar supérieure après 400px de scroll
          setNavbarVisible(scrollY < 400);
          
          // Afficher le menu "pill" en bas après 600px
          setShowBottomMenu(scrollY > 600);
          
          ticking = false;
        });
        ticking = true;
      }
    };

    const reveal = () => {
      const reveals = document.querySelectorAll('.reveal');
      for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 100;
        if (elementTop < windowHeight - elementVisible) {
          reveals[i].classList.add('active');
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('scroll', reveal, { passive: true });
    
    setTimeout(reveal, 100);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scroll', reveal);
    };
  }, []);

  const particles = useMemo(() => {
    return Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      size: Math.random() * 3 + 1,
      top: Math.random() * 100,
      left: Math.random() * 100,
      duration: Math.random() * 20 + 20,
      delay: Math.random() * -40,
      opacity: Math.random() * 0.08 + 0.02
    }));
  }, []);

  return (
    <div className="min-h-screen selection:bg-indigo-100 selection:text-indigo-900 relative">
      <div className="global-background">
        <div className="beam-layer"></div>
        <div className="floating-orb w-[600px] h-[600px] bg-indigo-50 top-[-10%] left-[-10%]"></div>
        <div className="floating-orb w-[500px] h-[500px] bg-indigo-50/50 bottom-[-5%] right-[-5%] transition-all duration-[20s]" style={{ animationDelay: '2s' }}></div>
        
        {particles.map((p) => (
          <div
            key={p.id}
            className="particle"
            style={{
              width: `${p.size}px`,
              height: `${p.size}px`,
              top: `${p.top}%`,
              left: `${p.left}%`,
              opacity: p.opacity,
              animation: `particle-drift ${p.duration}s infinite linear`,
              animationDelay: `${p.delay}s`
            }}
          />
        ))}

        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      </div>

      <Navbar scrolled={scrolled} visible={navbarVisible} />
      
      <main className="relative">
        <div ref={heroRef} id="home">
          <Hero />
        </div>
        <ValueProposition />
        <Testimonials />
        <div id="demo">
          <HowItWorks />
        </div>
        <RevenueCalculator />
        <div id="audit">
          <FinalCTA />
        </div>
      </main>

      <StickyBottomMenu visible={showBottomMenu} />
      
      {/* ElevenLabs Conversational AI Widget */}
      <elevenlabs-convai agent-id="agent_9401kdzw262vf1e96wxknwchsxg3"></elevenlabs-convai>
      
      <Footer />
    </div>
  );
};

export default App;
