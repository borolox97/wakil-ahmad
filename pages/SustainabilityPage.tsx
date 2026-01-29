
import React from 'react';
import { Leaf, Droplets, Zap, Recycle, Trophy, ChevronRight, Share2, Info } from 'lucide-react';
import { ECO_METRICS } from '../constants';

const SustainabilityPage: React.FC = () => {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-emerald-600 rounded-[3rem] p-10 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center gap-2 mb-6">
            <Leaf size={24} className="text-emerald-200" />
            <span className="font-bold text-sm tracking-widest uppercase">Magic for Tomorrow</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-6 leading-tight">Together, we build a greener future.</h1>
          <p className="text-emerald-50 text-lg opacity-90 mb-8">
            The Smart Disney Experience Platform doesn't just manage crowds—it manages our impact on the planet. Track your eco-contribution in real-time.
          </p>
          <div className="flex gap-4">
             <div className="bg-white text-emerald-700 px-6 py-3 rounded-2xl font-bold shadow-lg shadow-emerald-900/20">View My Eco-Score</div>
             <div className="bg-emerald-500 text-white border border-emerald-400 px-6 py-3 rounded-2xl font-bold hover:bg-emerald-400 transition-colors">How it works</div>
          </div>
        </div>
      </div>

      {/* Real-time Park Metrics */}
      <section>
        <div className="flex items-center justify-between mb-8">
           <h2 className="text-2xl font-bold">Park Impact Metrics</h2>
           <div className="flex items-center gap-2 text-slate-400 text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              Live simulation data
           </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Energy Saved', val: ECO_METRICS.energySaved, icon: Zap, color: 'text-amber-500', bg: 'bg-amber-50' },
            { label: 'Water Recycled', val: ECO_METRICS.waterRecycled, icon: Droplets, color: 'text-blue-500', bg: 'bg-blue-50' },
            { label: 'Carbon Offset', val: ECO_METRICS.carbonOffset, icon: Leaf, color: 'text-emerald-500', bg: 'bg-emerald-50' },
            { label: 'Trees Planted', val: ECO_METRICS.treesPlanted, icon: Recycle, color: 'text-lime-600', bg: 'bg-lime-50' },
          ].map((m, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
               <div className={`${m.bg} ${m.color} w-12 h-12 rounded-2xl flex items-center justify-center mb-4`}>
                  <m.icon size={24} />
               </div>
               <div className="text-slate-400 text-xs font-bold uppercase mb-1 tracking-wider">{m.label}</div>
               <div className="text-2xl font-black text-slate-800">{m.val}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Eco Challenges */}
        <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
           <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Trophy className="text-amber-500" /> Active Eco-Challenges
           </h3>
           <div className="space-y-4">
              {[
                { title: 'Hydration Hero', desc: 'Use 5 refillable water stations in the park today.', points: '+200 pts', progress: 60 },
                { title: 'Paperless Pioneer', desc: 'Go 100% digital with tickets and menus.', points: '+150 pts', progress: 100 },
                { title: 'The Clean Team', desc: 'Properly sort 3 items in recycling bins.', points: '+100 pts', progress: 30 },
              ].map((c, i) => (
                <div key={i} className="p-5 border border-slate-50 bg-slate-50/50 rounded-2xl hover:bg-slate-100 transition-colors cursor-pointer group">
                   <div className="flex justify-between items-start mb-4">
                      <div>
                        <div className="font-bold text-slate-800 group-hover:text-emerald-700 transition-colors">{c.title}</div>
                        <p className="text-sm text-slate-500">{c.desc}</p>
                      </div>
                      <div className="font-black text-emerald-600 text-sm">{c.points}</div>
                   </div>
                   <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 transition-all duration-1000" style={{ width: `${c.progress}%` }}></div>
                   </div>
                </div>
              ))}
           </div>
        </div>

        {/* Rewards & Tips */}
        <div className="space-y-8">
           <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden group">
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-4">Your Eco-Impact Reward</h3>
                <p className="text-slate-400 text-sm mb-6">You've reached <span className="text-white font-bold italic">Forest Tier</span> this month! Claim your reward now.</p>
                <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl mb-8">
                   <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-slate-900 font-black">20%</div>
                   <div>
                      <div className="font-bold">Eco-Merchant Discount</div>
                      <div className="text-xs text-slate-500">Valid at select Tomorrowland shops</div>
                   </div>
                </div>
                <div className="flex gap-4">
                   <button className="flex-grow py-3 bg-emerald-500 text-white rounded-xl font-bold hover:bg-emerald-400 transition-colors">Claim Reward</button>
                   <button className="p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors"><Share2 size={20} /></button>
                </div>
              </div>
           </div>

           <div className="bg-blue-50 border border-blue-100 rounded-3xl p-6 flex gap-4">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-blue-500 shadow-sm shrink-0">
                 <Info size={20} />
              </div>
              <div>
                 <h4 className="font-bold text-blue-900 mb-1">Did you know?</h4>
                 <p className="text-sm text-blue-800 opacity-70">By using our optimized walking routes, you're not just saving time—you're reducing foot traffic impact on our botanical gardens!</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default SustainabilityPage;
