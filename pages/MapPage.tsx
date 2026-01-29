
import React, { useState } from 'react';
import { Search, MapPin, Coffee, Utensils, Info, Navigation, SlidersHorizontal } from 'lucide-react';

const MapPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  return (
    <div className="h-[calc(100vh-160px)] flex flex-col gap-6 animate-in fade-in zoom-in-95 duration-500">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search attractions, food, or restrooms..." 
            className="w-full pl-10 pr-4 py-3 bg-white rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-disney-blue shadow-sm"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto">
          {[
            { id: 'all', label: 'All', icon: Navigation },
            { id: 'rides', label: 'Rides', icon: MapPin },
            { id: 'dining', label: 'Dining', icon: Utensils },
            { id: 'shops', label: 'Shops', icon: Coffee },
          ].map((f) => (
            <button 
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                activeFilter === f.id ? 'bg-disney-blue text-white shadow-lg shadow-blue-500/30' : 'bg-white text-slate-600 border border-slate-200 hover:border-disney-blue'
              }`}
            >
              <f.icon size={16} />
              {f.label}
            </button>
          ))}
          <button className="p-2 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50">
            <SlidersHorizontal size={18} />
          </button>
        </div>
      </div>

      <div className="flex-grow bg-slate-200 rounded-[2.5rem] border-8 border-white shadow-2xl relative overflow-hidden group">
        {/* Mock Map Background */}
        <div className="absolute inset-0 bg-[#e5e7eb] flex items-center justify-center">
            {/* SVG Illustration of Disney World (Simplified) */}
            <svg viewBox="0 0 800 600" className="w-full h-full opacity-60">
                <path d="M400,300 L600,100 L750,300 L600,500 Z" fill="#d1d5db" />
                <circle cx="400" cy="300" r="150" fill="#9ca3af" opacity="0.2" />
                <path d="M200,150 Q400,50 600,150 T800,150" fill="none" stroke="#60a5fa" strokeWidth="10" strokeLinecap="round" strokeDasharray="20 10" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center flex-col text-slate-400 font-bold uppercase tracking-widest pointer-events-none">
                <p className="text-6xl opacity-20">The Magic Kingdom</p>
                <p className="text-xl opacity-10">Smart Navigation Active</p>
            </div>
        </div>

        {/* Map Pins Mockup */}
        <div className="absolute top-1/4 left-1/3 group/pin cursor-pointer animate-bounce duration-1000">
           <div className="bg-red-500 text-white p-2 rounded-full shadow-lg border-2 border-white">
              <MapPin size={20} />
           </div>
           <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-white px-3 py-1 rounded-lg shadow-md text-xs font-bold whitespace-nowrap opacity-0 group-hover/pin:opacity-100 transition-opacity">
              Cinderella Castle
           </div>
        </div>

        <div className="absolute top-1/2 right-1/4 group/pin cursor-pointer">
           <div className="bg-blue-500 text-white p-2 rounded-full shadow-lg border-2 border-white">
              <MapPin size={20} />
           </div>
           <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-white px-3 py-1 rounded-lg shadow-md text-xs font-bold whitespace-nowrap opacity-0 group-hover/pin:opacity-100 transition-opacity">
              Space Mountain (35m)
           </div>
        </div>

        <div className="absolute bottom-1/3 left-1/2 group/pin cursor-pointer">
           <div className="bg-emerald-500 text-white p-2 rounded-full shadow-lg border-2 border-white">
              <Utensils size={20} />
           </div>
           <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-white px-3 py-1 rounded-lg shadow-md text-xs font-bold whitespace-nowrap opacity-0 group-hover/pin:opacity-100 transition-opacity">
              Be Our Guest Restaurant
           </div>
        </div>

        {/* Floating Map Controls */}
        <div className="absolute right-6 bottom-6 flex flex-col gap-2">
          <button className="w-12 h-12 bg-white rounded-2xl shadow-xl flex items-center justify-center text-slate-600 hover:text-disney-blue transition-colors">
            <Navigation size={24} />
          </button>
          <div className="flex flex-col bg-white rounded-2xl shadow-xl border border-slate-100">
            <button className="w-12 h-12 flex items-center justify-center text-slate-600 hover:text-disney-blue border-b border-slate-50 text-xl font-bold">+</button>
            <button className="w-12 h-12 flex items-center justify-center text-slate-600 hover:text-disney-blue text-xl font-bold">−</button>
          </div>
        </div>

        {/* Selected Location Card (Overlay) */}
        <div className="absolute bottom-6 left-6 right-20 sm:right-auto sm:w-80 bg-white/95 backdrop-blur-md rounded-3xl p-5 shadow-2xl border border-white/50 animate-in slide-in-from-left duration-500">
           <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="font-extrabold text-slate-800">Cinderella Castle</h4>
                <p className="text-xs text-slate-500">The heart of the Magic Kingdom</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                 <Info size={20} />
              </div>
           </div>
           <div className="flex gap-4 mb-6">
              <div className="flex-1 text-center py-2 bg-slate-50 rounded-xl">
                 <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Distance</div>
                 <div className="font-bold text-slate-700">120m</div>
              </div>
              <div className="flex-1 text-center py-2 bg-slate-50 rounded-xl">
                 <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Time</div>
                 <div className="font-bold text-slate-700">2 min walk</div>
              </div>
           </div>
           <button className="w-full py-3 bg-disney-blue text-white rounded-2xl font-bold shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2">
              <Navigation size={18} /> Start Navigation
           </button>
        </div>
      </div>
    </div>
  );
};

export default MapPage;
