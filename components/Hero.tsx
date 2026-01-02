
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-44 overflow-hidden bg-[#050505]">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="hero-grid absolute inset-0"></div>
        <div className="hero-arc"></div>
        <div className="hero-glow-spot"></div>
        
        {/* Abstract Background Gradient */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full text-center">
        {/* Floating Icons (Fintech/SaaS Visual Style) */}
        <div className="absolute inset-0 pointer-events-none hidden lg:block">
           <div className="floating-icon absolute bottom-[20%] left-[20%] w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center shadow-2xl shadow-indigo-500/40">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
           </div>
           <div className="floating-icon absolute bottom-[20%] right-[20%] w-14 h-14 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 flex items-center justify-center shadow-2xl shadow-indigo-400/40" style={{ animationDelay: '1s' }}>
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
           </div>
        </div>

        <div className="max-w-5xl mx-auto mt-10 md:mt-16">
          {/* 1. Primary Hook - Extreme Typography Refinement */}
          <h1 
            className="fade-up text-5xl sm:text-7xl md:text-8xl lg:text-[100px] font-[900] tracking-[-0.055em] text-white mb-8 leading-[0.92]"
            style={{ animationDelay: '300ms' }}
          >
            Maîtrisez Votre Flux <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-gray-500">de Nouveaux Patients.</span>
          </h1>

          {/* 2. Micro-Explainer Line */}
          <p 
            className="fade-up text-base md:text-xl text-gray-400 max-w-2xl mx-auto mb-14 leading-relaxed font-light px-4"
            style={{ animationDelay: '500ms' }}
          >
            Nous déployons des systèmes d'intelligence artificielle éprouvés qui <br className="hidden md:block" />
            automatisent l'acquisition et la prise de rendez-vous pour votre clinique.
          </p>

          {/* 3. Primary CTA */}
          <div 
            className="fade-up flex flex-col items-center gap-4"
            style={{ animationDelay: '700ms' }}
          >
            <button className="bg-indigo-600 text-white px-12 py-5 rounded-2xl text-lg font-bold btn-premium btn-glow hover:bg-indigo-500 transition-all shadow-[0_0_30px_rgba(99,102,241,0.3)] border border-indigo-400/20">
              Réserver un audit stratégique
            </button>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">Analyse personnalisée • Sans engagement</span>
          </div>

          {/* 4. Credibility Strip */}
          <div 
            className="fade-up mt-24 pt-10 border-t border-white/5 max-w-3xl mx-auto"
            style={{ animationDelay: '900ms' }}
          >
            <span className="text-[9px] font-black uppercase tracking-[0.4em] text-gray-600 mb-8 block">NOS SYSTÈMES SONT APPROUVÉS PAR</span>
            <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 opacity-40 grayscale contrast-125">
               <div className="flex items-center gap-2">
                 <div className="w-6 h-6 bg-white rounded-sm"></div>
                 <span className="text-white font-bold text-sm tracking-tighter">MEDCORE</span>
               </div>
               <div className="flex items-center gap-2">
                 <div className="w-6 h-6 bg-white rounded-full"></div>
                 <span className="text-white font-bold text-sm tracking-tighter">ESTHÉTIQUE PRO</span>
               </div>
               <div className="flex items-center gap-2">
                 <div className="w-8 h-4 bg-white rounded-md"></div>
                 <span className="text-white font-bold text-sm tracking-tighter">SANTE AI</span>
               </div>
               <div className="flex items-center gap-2">
                 <div className="w-5 h-5 bg-white rotate-45"></div>
                 <span className="text-white font-bold text-sm tracking-tighter">CLINIQUE LUXE</span>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Aesthetic transition to next section */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
    </section>
  );
};
