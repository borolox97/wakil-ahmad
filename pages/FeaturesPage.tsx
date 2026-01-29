
import React from 'react';
import { 
  Zap, Navigation, Ticket, Sparkles, Leaf, Shield, 
  Search, Users, Clock, Map as MapIcon, Calendar, Activity
} from 'lucide-react';

const FeaturesPage: React.FC = () => {
  const features = [
    {
      title: "AI Crowd Management",
      icon: Users,
      desc: "Utilizes historical data and real-time tracking to predict and manage park-wide visitor distribution.",
      points: ["Real-time wait time analysis", "Dynamic flow redirection", "Peak hour forecasting"]
    },
    {
      title: "Smart Navigation",
      icon: Navigation,
      desc: "Context-aware mapping that guides visitors to their destination with accessibility in mind.",
      points: ["Optimized walking routes", "Indoor location tracking", "Service finder (Restrooms/First Aid)"]
    },
    {
      title: "Digital Ecosystem",
      icon: Ticket,
      desc: "One single touchpoint for tickets, fast passes, dining, and mobile payments.",
      points: ["Contactless park entry", "Unified booking system", "Simulated digital wallet"]
    },
    {
      title: "AI Personalization",
      icon: Sparkles,
      desc: "Hyper-personalized itineraries based on user age, group size, and personal preferences.",
      points: ["Machine-learned suggestions", "Smart day optimization", "Adaptive itinerary updates"]
    },
    {
      title: "Sustainability Engine",
      icon: Leaf,
      desc: "Integrated modules that track and gamify the environmental impact of every visitor.",
      points: ["Energy/Water usage tracking", "Eco-challenge rewards", "Greener operations analytics"]
    },
    {
      title: "Enterprise Admin",
      icon: Activity,
      desc: "Powerful decision-support tools for park managers to ensure safety and efficiency.",
      points: ["Visitor flow heatmaps", "Operational health monitoring", "Automated reporting system"]
    }
  ];

  return (
    <div className="space-y-16 py-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl font-black mb-6">Innovative Core Features</h1>
        <p className="text-lg text-slate-600 leading-relaxed">
          The Smart Disney Experience Platform combines multiple emerging technologies to create a seamless, efficient, and sustainable theme park environment.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, i) => (
          <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
            <div className="w-14 h-14 bg-slate-50 text-disney-blue rounded-2xl flex items-center justify-center mb-6 group-hover:bg-disney-blue group-hover:text-white transition-all transform group-hover:rotate-6">
               <feature.icon size={28} />
            </div>
            <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
            <p className="text-slate-500 text-sm mb-6 leading-relaxed">{feature.desc}</p>
            <ul className="space-y-3">
               {feature.points.map((pt, j) => (
                 <li key={j} className="flex items-center gap-2 text-xs font-bold text-slate-700">
                    <div className="w-1.5 h-1.5 bg-disney-blue rounded-full"></div>
                    {pt}
                 </li>
               ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 text-white rounded-[3rem] p-12 flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1">
           <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4">
              Academic Framework
           </div>
           <h2 className="text-3xl font-bold mb-6 italic">Built on Digital Thinking & Innovation principles.</h2>
           <p className="text-slate-400 leading-relaxed mb-8">
             This platform follows the Design Thinking methodology: Empathize with visitor frustrations, Define the operational bottlenecks, Ideate tech-driven solutions, and Prototype for validation.
           </p>
           <div className="flex items-center gap-6">
              <div className="flex flex-col">
                 <span className="text-2xl font-black text-blue-400">98%</span>
                 <span className="text-[10px] uppercase font-bold text-slate-500">User Satisfaction</span>
              </div>
              <div className="h-10 w-px bg-slate-800"></div>
              <div className="flex flex-col">
                 <span className="text-2xl font-black text-blue-400">35%</span>
                 <span className="text-[10px] uppercase font-bold text-slate-500">Queue Reduction</span>
              </div>
              <div className="h-10 w-px bg-slate-800"></div>
              <div className="flex flex-col">
                 <span className="text-2xl font-black text-blue-400">12T</span>
                 <span className="text-[10px] uppercase font-bold text-slate-500">CO2 Saved / Year</span>
              </div>
           </div>
        </div>
        <div className="flex-1 w-full flex justify-center">
           <div className="grid grid-cols-2 gap-4">
              <div className="w-32 h-32 bg-white/5 rounded-3xl border border-white/10 flex items-center justify-center animate-pulse">
                 <Shield size={40} className="text-white/20" />
              </div>
              <div className="w-32 h-32 bg-white/5 rounded-3xl border border-white/10 flex items-center justify-center animate-pulse delay-75">
                 <Zap size={40} className="text-white/20" />
              </div>
              <div className="w-32 h-32 bg-white/5 rounded-3xl border border-white/10 flex items-center justify-center animate-pulse delay-150">
                 <Calendar size={40} className="text-white/20" />
              </div>
              <div className="w-32 h-32 bg-white/5 rounded-3xl border border-white/10 flex items-center justify-center animate-pulse delay-300">
                 <Clock size={40} className="text-white/20" />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturesPage;
