
import React, { useState, useEffect, useMemo, useRef } from 'react';
import ReactDOM from 'react-dom/client';

// --- Global Type Augmentation ---
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'elevenlabs-convai': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        'agent-id': string;
      };
    }
  }
}

// --- Components ---

const Navbar = ({ scrolled, visible }: { scrolled: boolean; visible: boolean }) => (
  <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] 
    ${visible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'}
    ${scrolled ? 'glass-nav py-4' : 'bg-transparent py-10'}`}>
    <div className="max-w-[1400px] mx-auto px-10 flex items-center justify-between">
      <div className="flex items-center gap-3 group cursor-pointer">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-600/20 group-hover:scale-110 transition-transform duration-500">
          <span className="text-white font-black text-sm">É</span>
        </div>
        <span className="font-black text-xl tracking-tight text-white uppercase">ÉCLAT AI</span>
      </div>
      <div className="hidden md:flex items-center gap-12 text-[10px] font-bold uppercase tracking-[0.25em] text-gray-400">
        <a href="#features" className="hover:text-white transition-colors">Solutions</a>
        <a href="#results" className="hover:text-white transition-colors">Résultats</a>
        <a href="#demo" className="hover:text-white transition-colors">Méthodologie</a>
      </div>
      <div className="flex items-center gap-8">
        <button className="bg-white text-black px-8 py-3.5 rounded-full text-[10px] font-black uppercase tracking-[0.15em] hover:bg-gray-100 transition-all shadow-xl">
          Réserver mon Audit
        </button>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section className="relative min-h-screen flex items-center pt-32 pb-44 overflow-hidden bg-transparent">
    <div className="max-w-7xl mx-auto px-6 relative z-10 w-full text-center">
      <div className="max-w-5xl mx-auto mt-16">
        <h1 className="reveal active text-5xl sm:text-7xl md:text-8xl lg:text-[100px] font-[900] tracking-tighter text-white mb-8 leading-[0.92]">
          Maîtrisez Votre Flux <br /> 
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-gray-500">de Nouveaux Patients.</span>
        </h1>
        <p className="reveal active stagger-1 text-base md:text-xl text-gray-400 max-w-2xl mx-auto mb-14 leading-relaxed font-light">
          Nous déployons des systèmes d'intelligence artificielle éprouvés qui automatisent l'acquisition et la prise de rendez-vous pour votre clinique.
        </p>
        <div className="reveal active stagger-2 flex flex-col items-center gap-4">
          <button className="bg-indigo-600 text-white px-12 py-5 rounded-2xl text-lg font-bold hover:bg-indigo-500 transition-all shadow-[0_0_30px_rgba(99,102,241,0.3)] border border-indigo-400/20">
            Réserver un audit stratégique
          </button>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">Analyse personnalisée • Sans engagement</span>
        </div>
      </div>
    </div>
  </section>
);

const ValueProposition = () => (
  <section id="features" className="py-48 bg-transparent">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-36 reveal">
        <span className="text-indigo-600 font-bold text-[10px] uppercase tracking-[0.4em] mb-6 block">NOTRE EXPERTISE</span>
        <h2 className="text-5xl md:text-7xl lg:text-[85px] font-[900] text-gray-900 leading-[0.9] tracking-tighter">
          L'IA de pointe au service <br /> de l'excellence médicale.
        </h2>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {[
          { title: "Performance Prédictive", tag: "ANALYTIQUE", desc: "Identifiez vos leviers de croissance grâce à une analyse chirurgicale de votre tunnel de conversion." },
          { title: "Orchestration Omnicanale", tag: "IA CONVERSATIONNELLE", desc: "Automatisez vos échanges sur Instagram, WhatsApp et Web avec une IA qui capture l'ADN de votre clinique.", featured: true },
          { title: "Excellence Continue", tag: "RELATIONNEL", desc: "Réduisez drastiquement vos no-shows avec un système de relance ultra-personnalisé et humain." }
        ].map((card, i) => (
          <div key={i} className={`reveal stagger-${i+1} premium-card p-12 rounded-[3rem] h-full flex flex-col group ${card.featured ? 'lg:scale-105 border-indigo-500/30' : ''}`}>
            <span className="text-[10px] font-black tracking-[0.3em] text-indigo-400/80 mb-8 block uppercase">{card.tag}</span>
            <h3 className="text-2xl md:text-3xl font-black mb-6 tracking-tight text-white leading-tight">{card.title}</h3>
            <p className="text-gray-400 font-light text-lg leading-relaxed mb-8">{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const RevenueCalculator = () => {
  const [delay, setDelay] = useState(30);
  const [leads, setLeads] = useState(10);
  const [revenue, setRevenue] = useState(8000);
  const [displayMonthly, setDisplayMonthly] = useState(0);

  const monthlyLoss = useMemo(() => {
    const factor = delay <= 30 ? 0.22 : 0.45;
    const potential = leads * 30.44 * 0.15 * revenue;
    return Math.round(potential * factor);
  }, [delay, leads, revenue]);

  useEffect(() => {
    const timer = setTimeout(() => setDisplayMonthly(monthlyLoss), 100);
    return () => clearTimeout(timer);
  }, [monthlyLoss]);

  const formatCurrency = (val: number) => new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD', maximumFractionDigits: 0 }).format(val);

  return (
    <section className="py-40 bg-transparent">
      <div className="max-w-4xl mx-auto px-6 reveal">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-bold text-[10px] uppercase tracking-[0.3em] mb-6">DIAGNOSTIC DE RENTABILITÉ</span>
          <h2 className="text-4xl md:text-6xl font-[900] text-white tracking-tight">Votre <span className="text-indigo-400">Potentiel Inexploité</span></h2>
        </div>
        <div className="bg-[#0a1229]/80 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-12 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest block mb-4">Délai de réponse (min)</label>
                <input type="range" min="1" max="120" value={delay} onChange={e => setDelay(parseInt(e.target.value))} className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"/>
                <div className="text-indigo-400 font-black mt-2">{delay} minutes</div>
              </div>
              <div>
                <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest block mb-4">Volume Leads / Jour</label>
                <input type="number" value={leads} onChange={e => setLeads(parseInt(e.target.value) || 0)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-bold"/>
              </div>
            </div>
            <div className="bg-indigo-600/10 rounded-[2rem] p-8 border border-indigo-500/20 flex flex-col justify-center">
              <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-2">Perte Mensuelle Estimée</span>
              <div className="text-5xl font-black text-white tracking-tighter transition-all duration-500">{formatCurrency(displayMonthly)}</div>
              <div className="mt-6 pt-6 border-t border-white/5">
                <button className="w-full bg-white text-black py-4 rounded-xl font-black text-sm uppercase tracking-widest hover:bg-indigo-50 transition-all">Récupérer ce flux</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const StickyBottomMenu = ({ visible }: { visible: boolean }) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
  };
  return (
    <div className={`pill-nav-container ${visible ? 'visible' : ''}`}>
      <nav className="pill-nav-glass p-2 flex items-center gap-2">
        <button onClick={() => scrollTo('home')} className="pill-btn active">Accueil</button>
        <button onClick={() => scrollTo('features')} className="pill-btn">Solutions</button>
        <button onClick={() => scrollTo('demo')} className="pill-btn">Diagnostic</button>
      </nav>
    </div>
  );
};

const Footer = () => (
  <footer className="relative border-t border-white/5 pt-24 pb-12 bg-gradient-to-br from-[#050505] via-[#0a1229] to-[#050505] animate-footer-gradient">
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="grid md:grid-cols-4 gap-12 mb-20">
        <div className="col-span-2">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg"><span className="text-white font-black">É</span></div>
            <span className="font-black text-xl text-white uppercase tracking-tight">ÉCLAT AI</span>
          </div>
          <p className="text-gray-400 text-base leading-relaxed max-w-sm font-light">Le partenaire de confiance des cliniques d'exception. Nous fusionnons médecine esthétique et IA pour l'excellence opérationnelle.</p>
        </div>
        <div>
          <h4 className="font-black mb-7 text-[10px] uppercase tracking-widest text-white">Lien Utiles</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-indigo-400">Audit Stratégique</a></li>
            <li><a href="#" className="hover:text-indigo-400">Cas Patients</a></li>
            <li><a href="#" className="hover:text-indigo-400">Confidentialité</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-black mb-7 text-[10px] uppercase tracking-widest text-white">Newsletter</h4>
          <div className="flex gap-2">
            <input type="email" placeholder="Email" className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white w-full"/>
            <button className="bg-white text-black px-4 rounded-lg font-black text-[10px] uppercase">Ok</button>
          </div>
        </div>
      </div>
      <div className="border-t border-white/5 pt-10 text-center text-gray-500 text-[10px] font-bold tracking-widest uppercase">
        © 2024 ÉCLAT AI SAS. TOUS DROITS RÉSERVÉS.
      </div>
    </div>
  </footer>
);

// --- Main App ---

const App = () => {
  const [scrolled, setScrolled] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [bgColor, setBgColor] = useState('#050505');
  const [textColor, setTextColor] = useState('#ffffff');

  const sections = [
    { id: 'home', color: '#050505', text: '#ffffff' },
    { id: 'features', color: '#ffffff', text: '#111827' },
    { id: 'results', color: '#000000', text: '#ffffff' },
    { id: 'calc', color: '#020617', text: '#ffffff' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 50);
      setNavVisible(y < 400 || y < 50);
      setShowMenu(y > 600);

      // Morphing Logic
      let current = sections[0];
      sections.forEach(s => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight / 2) {
          current = s;
        }
      });
      setBgColor(current.color);
      setTextColor(current.text);

      // Reveal Logic
      const reveals = document.querySelectorAll('.reveal');
      reveals.forEach(r => {
        if (r.getBoundingClientRect().top < window.innerHeight - 100) r.classList.add('active');
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-transition min-h-screen" style={{ backgroundColor: bgColor, color: textColor }}>
      <Navbar scrolled={scrolled} visible={navVisible} />
      <main>
        <div id="home"><Hero /></div>
        <div id="features"><ValueProposition /></div>
        <div id="calc"><RevenueCalculator /></div>
        <div id="audit" className="py-40 text-center reveal">
          <h2 className="text-6xl font-black mb-8 tracking-tighter">Prêt pour le changement?</h2>
          <button className="bg-indigo-600 text-white px-16 py-6 rounded-full text-xl font-black shadow-2xl hover:scale-105 transition-all">Démarrer mon audit</button>
        </div>
      </main>
      <StickyBottomMenu visible={showMenu} />
      <elevenlabs-convai agent-id="agent_9401kdzw262vf1e96wxknwchsxg3"></elevenlabs-convai>
      <Footer />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(<App />);
