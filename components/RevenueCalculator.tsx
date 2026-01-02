
import React, { useState, useEffect, useMemo } from 'react';

export const RevenueCalculator: React.FC = () => {
  // Inputs
  const [delay, setDelay] = useState(30); // minutes
  const [leadsPerDay, setLeadsPerDay] = useState(10);
  const [avgRevenue, setAvgRevenue] = useState(8000);
  const [hoursPerDay, setHoursPerDay] = useState(8);
  const [daysPerWeek, setDaysPerWeek] = useState(5);
  const [conversionRate, setConversionRate] = useState(0.15);

  // Results state
  const [monthlyLoss, setMonthlyLoss] = useState(0);
  const [displayMonthly, setDisplayMonthly] = useState(0);

  // Logic calculation
  const calculatedResults = useMemo(() => {
    const delayFactor = delay <= 5 ? 0.02 : delay <= 30 ? 0.22 : delay <= 120 ? 0.45 : 0.75;
    const weeklyHours = hoursPerDay * daysPerWeek;
    const totalWeeklyHours = 168; 
    const coverageGap = 1 - (weeklyHours / totalWeeklyHours);
    
    const monthlyLeads = leadsPerDay * 30.44;
    const potentialMonthlyRevenue = monthlyLeads * conversionRate * avgRevenue;
    
    const lossFromDelay = potentialMonthlyRevenue * (1 - coverageGap) * delayFactor;
    const lossFromOffHours = potentialMonthlyRevenue * coverageGap * 0.45;
    
    const totalMonthly = Math.round(lossFromDelay + lossFromOffHours);
    return {
      monthly: totalMonthly,
      annual: totalMonthly * 12
    };
  }, [delay, leadsPerDay, avgRevenue, hoursPerDay, daysPerWeek, conversionRate]);

  useEffect(() => {
    setMonthlyLoss(calculatedResults.monthly);
  }, [calculatedResults.monthly]);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const startValue = displayMonthly;
    const endValue = monthlyLoss;
    const duration = 800;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeOutQuad = (t: number) => t * (2 - t);
      const current = Math.floor(easeOutQuad(progress) * (endValue - startValue) + startValue);
      setDisplayMonthly(current);
      if (progress < 1) window.requestAnimationFrame(step);
    };

    window.requestAnimationFrame(step);
  }, [monthlyLoss]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('fr-MA', { 
      style: 'currency', 
      currency: 'MAD', 
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <section className="py-40 bg-[#020617] relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-indigo-600/10 blur-[150px] rounded-full"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 reveal">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-bold text-[10px] uppercase tracking-[0.3em] mb-6">
            Diagnostic de Rentabilité
          </span>
          <h2 className="text-4xl md:text-6xl font-[900] text-white mb-6 tracking-tight leading-tight">
            Votre <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Potentiel de Croissance</span>
          </h2>
        </div>

        {/* Single Premium Card */}
        <div className="bg-[#0a1229]/60 backdrop-blur-3xl border border-white/10 rounded-[4rem] overflow-hidden shadow-2xl reveal stagger-1">
          
          {/* TOP SECTION: KPIs */}
          <div className="p-10 md:p-14 space-y-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-1.5 h-6 bg-blue-500 rounded-full"></div>
              <h3 className="text-white text-xl font-bold tracking-tight uppercase tracking-[0.05em]">Paramètres de la Clinique</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
              {/* Delay Slider */}
              <div className="md:col-span-2 space-y-6">
                <div className="flex justify-between items-end">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Délai de réponse moyen</label>
                  <span className="text-blue-400 font-black text-2xl tracking-tighter">{delay < 60 ? `${delay} min` : `${Math.round(delay/60)} h`}</span>
                </div>
                <input 
                  type="range" min="1" max="1440" value={delay} 
                  onChange={(e) => setDelay(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500 transition-all hover:bg-slate-700"
                />
              </div>

              {/* Volume & Revenue */}
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Volume de Leads / Jour</label>
                <div className="relative group">
                  <input 
                    type="number" value={leadsPerDay} 
                    onChange={(e) => setLeadsPerDay(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 font-black text-white text-xl focus:outline-none focus:border-blue-500/50 transition-all hover:bg-white/10"
                  />
                  <span className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-500 font-black text-xs uppercase tracking-widest">Leads</span>
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Revenu Moyen / Patient</label>
                <div className="relative group">
                  <input 
                    type="number" value={avgRevenue} 
                    onChange={(e) => setAvgRevenue(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 font-black text-white text-xl focus:outline-none focus:border-blue-500/50 transition-all hover:bg-white/10"
                  />
                  <span className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-500 font-black text-xs uppercase tracking-widest">MAD</span>
                </div>
              </div>

              {/* Glass Dropdowns */}
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Couverture Horaire Équipe</label>
                <div className="relative group">
                  <select 
                    value={hoursPerDay} onChange={(e) => setHoursPerDay(parseInt(e.target.value))}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 font-black text-white text-lg focus:outline-none focus:border-blue-500/50 appearance-none transition-all cursor-pointer hover:bg-white/10 backdrop-blur-md"
                  >
                    <option value={8} className="bg-[#0f172a] font-black">8h / Jour (Standard)</option>
                    <option value={10} className="bg-[#0f172a] font-black">10h / Jour (Étendu)</option>
                    <option value={12} className="bg-[#0f172a] font-black">12h / Jour (Optimisé)</option>
                    <option value={24} className="bg-[#0f172a] font-black">24h / Jour (IA Active)</option>
                  </select>
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-blue-400 group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Taux de Conversion Actuel</label>
                <div className="relative group">
                  <select 
                    value={conversionRate} onChange={(e) => setConversionRate(parseFloat(e.target.value))}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 font-black text-white text-lg focus:outline-none focus:border-blue-500/50 appearance-none transition-all cursor-pointer hover:bg-white/10 backdrop-blur-md"
                  >
                    <option value={0.05} className="bg-[#0f172a] font-black">5% (Besoin d'IA)</option>
                    <option value={0.10} className="bg-[#0f172a] font-black">10% (Performance Standard)</option>
                    <option value={0.15} className="bg-[#0f172a] font-black">15% (Efficacité Haute)</option>
                    <option value={0.25} className="bg-[#0f172a] font-black">25% (Élite Secteur)</option>
                  </select>
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-blue-400 group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM SECTION: RESULTS & ACTION */}
          <div className="bg-blue-600/10 border-t border-white/10 p-10 md:p-14 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 to-transparent pointer-events-none"></div>
            
            <div className="relative z-10 flex flex-col gap-14">
              {/* Vertical Results Flow */}
              <div className="space-y-12">
                <div className="space-y-2">
                  <span className="text-[10px] font-black tracking-[0.4em] text-blue-400 uppercase block mb-4">Perte Mensuelle Estimée</span>
                  <div className="text-6xl md:text-8xl font-[950] text-white tracking-tighter leading-none transition-all duration-300">
                    {formatCurrency(displayMonthly)}
                  </div>
                  <div className="h-1.5 w-24 bg-blue-500 rounded-full mt-6 shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
                </div>
                
                <div className="space-y-2">
                  <span className="text-[10px] font-black tracking-[0.4em] text-slate-500 uppercase block mb-4">Opportunité Annuelle Totale</span>
                  <div className="text-4xl md:text-6xl font-black text-blue-200/80 tracking-tight leading-none">
                    {formatCurrency(calculatedResults.annual)}
                  </div>
                </div>
              </div>

              {/* Strategic Note & Action Button */}
              <div className="space-y-10">
                <div className="bg-blue-500/10 rounded-3xl p-8 border border-blue-500/20 backdrop-blur-2xl shadow-xl">
                  <p className="text-base md:text-lg text-blue-100/90 leading-relaxed font-semibold flex items-start gap-4">
                    <svg className="w-6 h-6 text-blue-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <span>
                      <span className="text-blue-400 font-black uppercase tracking-wider mr-2">Note Stratégique :</span> 
                      Chaque minute de délai supplémentaire réduit vos revenus de manière exponentielle. Ces pertes sont 100% récupérables grâce à une infrastructure automatisée.
                    </span>
                  </p>
                </div>

                <div className="flex flex-col gap-6 items-center">
                  <button className="w-full max-w-2xl bg-white text-[#020617] py-7 rounded-full font-black text-2xl transition-all shadow-[0_20px_50px_rgba(59,130,246,0.4)] hover:bg-blue-50 hover:scale-[1.03] active:scale-95 flex items-center justify-center gap-4 group">
                    Récupérer ces Revenus
                    <svg className="w-7 h-7 transform transition-transform group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.5} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </button>
                  
                  <div className="flex justify-center items-center gap-10">
                    <span className="flex items-center gap-3 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
                      <div className="w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,1)] animate-pulse"></div>
                      Audit Offert
                    </span>
                    <span className="flex items-center gap-3 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
                      <div className="w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,1)] animate-pulse"></div>
                      Accompagnement VIP
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
