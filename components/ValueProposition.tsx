
import React from 'react';

export const ValueProposition: React.FC = () => {
  const cards = [
    {
      badge: "ANALYTIQUE",
      title: "Performance Prédictive",
      description: "Identifiez vos leviers de croissance grâce à une analyse chirurgicale de votre tunnel de conversion.",
      visual: (
        <div className="w-full h-32 bg-slate-800/50 rounded-xl border border-white/5 mt-6 relative overflow-hidden group-hover:border-indigo-500/20 transition-colors">
          <div className="absolute top-4 left-6 right-6 h-1.5 bg-white/5 rounded-full overflow-hidden">
             <div className="h-full w-3/4 bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]"></div>
          </div>
          <div className="absolute top-10 left-6 right-16 h-1.5 bg-white/5 rounded-full"></div>
          <div className="absolute top-16 left-6 right-24 h-1.5 bg-white/5 rounded-full"></div>
          <div className="absolute bottom-4 left-6 flex gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full"></div>
            </div>
            <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10"></div>
          </div>
        </div>
      )
    },
    {
      badge: "IA CONVERSATIONNELLE",
      title: "Orchestration Omnicanale",
      description: "Automatisez vos échanges sur Instagram, WhatsApp et Web avec une IA qui capture l'ADN de votre clinique.",
      featured: true,
      visual: (
        <div className="w-full h-44 bg-indigo-950/20 rounded-2xl border border-indigo-500/10 mt-8 relative overflow-hidden">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-16 bg-slate-900/80 backdrop-blur-2xl rounded-2xl border border-white/10 flex items-center px-6 shadow-2xl">
              <div className="w-10 h-10 rounded-full bg-indigo-600 flex-shrink-0 flex items-center justify-center shadow-lg shadow-indigo-500/40">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
              </div>
              <div className="ml-5 space-y-2">
                <div className="h-2 w-32 bg-white/20 rounded-full"></div>
                <div className="h-1.5 w-20 bg-white/5 rounded-full"></div>
              </div>
           </div>
           <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em] opacity-80">Agent Actif 24/7</div>
        </div>
      )
    },
    {
      badge: "RELATIONNEL",
      title: "Excellence Continue",
      description: "Réduisez drastiquement vos no-shows avec un système de relance ultra-personnalisé et humain.",
      visual: (
        <div className="w-full h-32 bg-slate-800/50 rounded-xl border border-white/5 mt-6 p-5 flex flex-col justify-center">
          <div className="flex justify-between items-center mb-4">
             <div className="h-2 w-20 bg-indigo-400/20 rounded-full"></div>
             <div className="h-4 w-12 bg-emerald-500/20 rounded-full flex items-center justify-center">
               <span className="text-[8px] font-bold text-emerald-400 uppercase">98%</span>
             </div>
          </div>
          <div className="grid grid-cols-6 gap-2">
            {[...Array(6)].map((_, i) => (
              <div key={i} className={`h-8 rounded ${i < 4 ? 'bg-indigo-500/40 border border-indigo-500/50' : 'bg-white/5 border border-white/10'}`}></div>
            ))}
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="features" className="relative py-48 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-36 reveal">
          <span className="text-indigo-600 font-bold text-[10px] uppercase tracking-[0.4em] mb-6 block">NOTRE EXPERTISE</span>
          <h2 className="text-5xl md:text-7xl lg:text-[85px] font-[900] text-gray-900 leading-[0.9] tracking-[-0.05em]">
            L'IA de pointe au service <br /> de l'excellence médicale.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {/* Card 01 */}
          <div className="reveal stagger-1 h-full">
            <div className="premium-card p-10 md:p-12 rounded-[3rem] h-full flex flex-col group">
              <span className="text-[10px] font-black tracking-[0.3em] text-indigo-400/80 mb-8 block uppercase">{cards[0].badge}</span>
              <h3 className="text-2xl md:text-3xl font-black mb-6 tracking-tight leading-tight text-white">{cards[0].title}</h3>
              <p className="text-gray-400 font-light text-lg leading-relaxed mb-8">{cards[0].description}</p>
              <div className="mt-auto">
                {cards[0].visual}
              </div>
            </div>
          </div>

          {/* Card 02 (Featured) */}
          <div className="reveal stagger-2 h-full lg:scale-110">
            <div className="premium-card card-featured p-12 md:p-14 rounded-[3.5rem] h-full flex flex-col group shadow-indigo-500/10 border-indigo-500/40">
              <div className="flex justify-between items-start mb-10">
                <span className="text-[11px] font-black tracking-[0.4em] text-indigo-400 block uppercase">{cards[1].badge}</span>
                <div className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30">
                  <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest">PRO</span>
                </div>
              </div>
              <h3 className="text-3xl md:text-4xl font-black mb-8 tracking-tighter leading-[0.95] text-white">{cards[1].title}</h3>
              <p className="text-gray-300 font-light text-xl leading-relaxed mb-10">{cards[1].description}</p>
              <div className="mt-auto">
                {cards[1].visual}
              </div>
            </div>
          </div>

          {/* Card 03 */}
          <div className="reveal stagger-3 h-full">
            <div className="premium-card p-10 md:p-12 rounded-[3rem] h-full flex flex-col group">
              <span className="text-[10px] font-black tracking-[0.3em] text-indigo-400/80 mb-8 block uppercase">{cards[2].badge}</span>
              <h3 className="text-2xl md:text-3xl font-black mb-6 tracking-tight leading-tight text-white">{cards[2].title}</h3>
              <p className="text-gray-400 font-light text-lg leading-relaxed mb-8">{cards[2].description}</p>
              <div className="mt-auto">
                {cards[2].visual}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
