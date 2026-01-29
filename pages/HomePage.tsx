
import React from 'react';
import { Cloud, Thermometer, Users, Clock, ArrowRight, Star, MapPin, Sparkles } from 'lucide-react';
import { RIDES } from '../constants';

interface HomePageProps {
  backendData?: any;
}

const HomePage: React.FC<HomePageProps> = ({ backendData }) => {
  // Use data from backend if available, otherwise use defaults
  const crowdInfo = backendData?.crowdLevel || { label: 'Low', percent: 22, color: 'green' };
  const weatherInfo = backendData?.weather || { temp: 78, condition: 'Sunny' };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Welcome & Weather */}
      <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Welcome back, Explorer! 👋</h1>
          <p className="text-slate-500">The Magic Kingdom is open until 11:00 PM today.</p>
        </div>
        <div className="flex items-center gap-6 bg-blue-50/50 p-4 rounded-2xl">
          <div className="flex items-center gap-3">
            <Cloud className="text-blue-500" />
            <div>
              <div className="text-sm text-slate-400">Weather</div>
              <div className="font-bold">{weatherInfo.temp}°F, {weatherInfo.condition}</div>
            </div>
          </div>
          <div className="h-8 w-px bg-blue-200"></div>
          <div className="flex items-center gap-3">
            <Users className="text-blue-500" />
            <div>
              <div className="text-sm text-slate-400">Crowd</div>
              <div className={`font-bold text-${crowdInfo.color}-600`}>
                {crowdInfo.label} ({crowdInfo.percent}%)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Action Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Star, label: "Top Recommendation", val: "Space Mountain", sub: "35 min wait", color: "text-purple-600", bg: "bg-purple-50" },
          { icon: Clock, label: "Your Next FastPass", val: "Pirates of the Caribbean", sub: "1:45 PM", color: "text-blue-600", bg: "bg-blue-50" },
          { icon: MapPin, label: "Nearby Attraction", val: "Jungle Cruise", sub: "200m away", color: "text-emerald-600", bg: "bg-emerald-50" },
          { icon: Thermometer, label: "Current Thermal Index", val: "Comfortable", sub: "Indoor areas available", color: "text-orange-600", bg: "bg-orange-50" },
        ].map((card, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
            <div className={`${card.bg} ${card.color} w-10 h-10 rounded-xl flex items-center justify-center mb-4`}>
              <card.icon size={20} />
            </div>
            <div className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">{card.label}</div>
            <div className="font-bold text-slate-800">{card.val}</div>
            <div className="text-sm text-slate-500 mt-1">{card.sub}</div>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Wait Times List */}
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-50 flex justify-between items-center">
            <h3 className="font-bold text-lg">Live Ride Wait Times</h3>
            <button className="text-disney-blue text-sm font-semibold flex items-center gap-1 hover:underline">
              View All <ArrowRight size={14} />
            </button>
          </div>
          <div className="divide-y divide-slate-50">
            {RIDES.slice(0, 6).map((ride) => (
              <div key={ride.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className={`w-2 h-2 rounded-full ${ride.waitTime > 60 ? 'bg-red-400' : ride.waitTime > 30 ? 'bg-yellow-400' : 'bg-green-400'}`}></div>
                  <div>
                    <div className="font-semibold text-slate-800">{ride.name}</div>
                    <div className="text-xs text-slate-400">{ride.location}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`font-bold ${ride.waitTime > 60 ? 'text-red-500' : 'text-slate-700'}`}>{ride.waitTime} min</div>
                  <div className="text-[10px] text-slate-400 uppercase font-medium">Wait Time</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Personalized Suggestions */}
        <div className="space-y-6">
          <div className="bg-disney-blue rounded-3xl p-6 text-white shadow-lg shadow-blue-500/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-20">
               <Sparkles size={100} />
            </div>
            <h3 className="text-xl font-bold mb-4 relative z-10">AI Daily Suggestion</h3>
            <p className="text-blue-100 text-sm mb-6 leading-relaxed relative z-10">
              Based on your Thrill preference, we recommend heading to Frontierland now. Crowds are 40% lower there compared to the park average.
            </p>
            <button className="w-full py-3 bg-white text-disney-blue rounded-xl font-bold text-sm shadow-xl hover:bg-blue-50 transition-colors relative z-10">
              Show Route
            </button>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <h3 className="font-bold text-lg mb-4">Upcoming Show</h3>
            <div className="rounded-2xl overflow-hidden mb-4 border border-slate-100">
               <img src="https://picsum.photos/seed/disney/400/200" alt="Show" className="w-full h-32 object-cover" />
            </div>
            <div className="flex justify-between items-start mb-2">
               <div className="font-bold text-slate-800">Festival of Fantasy</div>
               <div className="px-2 py-1 bg-blue-100 text-disney-blue text-[10px] font-bold rounded">LIVE SOON</div>
            </div>
            <div className="text-sm text-slate-500 flex items-center gap-1 mb-4">
               <Clock size={14} /> Starts in 15 mins
            </div>
            <button className="w-full py-2 border border-slate-200 rounded-lg text-sm font-semibold hover:bg-slate-50">
               Remind Me
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
