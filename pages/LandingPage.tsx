
import React from 'react';
/* Added Leaf icon to the imports to fix the error on line 140 */
import { Sparkles, ArrowRight, Shield, Zap, Globe, Map, Leaf } from 'lucide-react';

interface LandingPageProps {
  onEnter: () => void;
  onFeatures: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onEnter, onFeatures }) => {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <header className="relative magic-gradient overflow-hidden pt-20 pb-32">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-indigo-500/20 rounded-full blur-[100px]"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center text-white">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8 animate-bounce">
            <Sparkles size={16} className="text-yellow-400" />
            <span className="text-sm font-medium">New: AI-Powered Magic Planning</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight leading-tight">
            The Magic of <br /><span className="text-blue-400">Smart Technology</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-10 font-light leading-relaxed">
            Revolutionizing the Disney World experience through intelligent crowd management, real-time navigation, and sustainable planning.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={onEnter}
              className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold text-lg transition-all shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 group"
            >
              Enter Dashboard <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={onFeatures}
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-bold text-lg transition-all border border-white/20 backdrop-blur-md"
            >
              Explore Features
            </button>
          </div>
        </div>
      </header>

      {/* Core Problems Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Innovation for Real Challenges</h2>
          <div className="w-20 h-1 bg-disney-blue mx-auto mb-6"></div>
          <p className="text-slate-600 max-w-2xl mx-auto">
            SDEP is built to address the four pillars of modern theme park management: Efficiency, Satisfaction, Navigation, and Sustainability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Zap,
              title: "Overcrowding",
              desc: "AI algorithms predict peak times and redirect visitor flows to underutilized areas.",
              color: "text-amber-500",
              bg: "bg-amber-50"
            },
            {
              icon: Map,
              title: "Navigation",
              desc: "Dynamic mapping ensures visitors find the fastest paths and essential services instantly.",
              color: "text-blue-500",
              bg: "bg-blue-50"
            },
            {
              icon: Globe,
              title: "Sustainability",
              desc: "Gamified eco-challenges encourage visitors to reduce their environmental footprint.",
              color: "text-emerald-500",
              bg: "bg-emerald-50"
            }
          ].map((feature, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
              <div className={`${feature.bg} w-14 h-14 rounded-2xl flex items-center justify-center ${feature.color} mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* App Preview Mock */}
      <section className="bg-slate-100 py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 text-left">
            <h2 className="text-4xl font-bold mb-6">Designed for Everyone</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Our intuitive interface ensures that whether you're a first-time visitor or a Disney pro, the platform works for you. From one-tap ride bookings to real-time park analytics.
            </p>
            <div className="space-y-4">
              {[
                "Mobile-first responsive design",
                "High-contrast accessibility modes",
                "Real-time data synchronization",
                "Integrated digital wallet mockup"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                    <Shield size={14} />
                  </div>
                  <span className="font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 relative">
             <div className="bg-white rounded-[2rem] shadow-2xl p-4 border-8 border-slate-800 w-full max-w-sm mx-auto overflow-hidden relative">
                <div className="h-6 w-32 bg-slate-800 rounded-full mx-auto mb-4"></div>
                <div className="space-y-4">
                   <div className="h-40 bg-blue-50 rounded-2xl flex items-center justify-center">
                      <Sparkles className="text-blue-300" size={48} />
                   </div>
                   <div className="space-y-2">
                      <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                      <div className="h-4 bg-slate-100 rounded w-1/2"></div>
                   </div>
                   <div className="grid grid-cols-2 gap-3">
                      <div className="h-20 bg-slate-50 rounded-xl"></div>
                      <div className="h-20 bg-slate-50 rounded-xl"></div>
                   </div>
                   <div className="h-12 bg-disney-blue rounded-xl"></div>
                </div>
                <div className="absolute inset-x-0 bottom-4 text-center text-[10px] text-slate-400 font-mono">
                   SIMULATED UI MOCKUP
                </div>
             </div>
             {/* Decorative floating cards */}
             <div className="absolute -top-10 -right-10 bg-white p-4 rounded-2xl shadow-xl hidden lg:block animate-bounce">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                    <Leaf size={20} />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Eco-Points</div>
                    <div className="font-bold">1,250</div>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 bg-disney-blue text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-3xl mx-auto relative z-10">
          <h2 className="text-4xl font-bold mb-8 italic">"Building the future of entertainment, one smart step at a time."</h2>
          <button 
            onClick={onEnter}
            className="px-10 py-5 bg-white text-disney-blue rounded-full font-extrabold text-xl hover:scale-105 transition-transform shadow-2xl"
          >
            Launch the Platform
          </button>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
