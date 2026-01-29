
import React, { useState } from 'react';
import { Sparkles, Calendar, Users, Zap, Clock, Send, CheckCircle2, RefreshCcw } from 'lucide-react';
import { UserPreferences, ItineraryItem } from '../types';
import { generateItinerary } from '../geminiService';

const PlannerPage: React.FC = () => {
  const [prefs, setPrefs] = useState<UserPreferences>({
    ageGroup: 'Adults (18-64)',
    duration: 8,
    preference: 'Thrill'
  });
  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState<ItineraryItem[] | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    const data = await generateItinerary(prefs);
    setItinerary(data);
    setLoading(false);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-left flex-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-bold mb-4">
             <Sparkles size={14} /> POWERED BY GEMINI AI
          </div>
          <h1 className="text-4xl font-black mb-4 tracking-tight">Personal Magic Planner</h1>
          <p className="text-lg text-slate-500 leading-relaxed">
            Tell us who you're with and what you love, and our AI will build a perfectly optimized day for you, factoring in crowd levels, walking distances, and your personal favorites.
          </p>
        </div>
        <div className="flex-1 w-full max-w-md bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <Users size={16} /> Who are you visiting with?
            </label>
            <select 
              value={prefs.ageGroup}
              onChange={(e) => setPrefs({...prefs, ageGroup: e.target.value})}
              className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-disney-blue font-medium"
            >
              <option>Families with Kids (3-12)</option>
              <option>Teens (13-17)</option>
              <option>Adults (18-64)</option>
              <option>Seniors (65+)</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <Clock size={16} /> How long is your visit today?
            </label>
            <div className="flex items-center gap-4">
              <input 
                type="range" 
                min="4" max="14" step="1" 
                value={prefs.duration}
                onChange={(e) => setPrefs({...prefs, duration: parseInt(e.target.value)})}
                className="flex-grow accent-disney-blue" 
              />
              <span className="font-bold text-slate-800 whitespace-nowrap">{prefs.duration} Hours</span>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <Zap size={16} /> What kind of rides do you prefer?
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['Thrill', 'Family', 'Kids'] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => setPrefs({...prefs, preference: p})}
                  className={`py-2 rounded-xl text-xs font-bold transition-all border ${
                    prefs.preference === p ? 'bg-disney-blue text-white border-disney-blue shadow-lg' : 'bg-white text-slate-500 border-slate-200'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-xl shadow-blue-500/30 hover:scale-[1.02] transition-transform disabled:opacity-50"
          >
            {loading ? <RefreshCcw className="animate-spin" /> : <Send size={18} />}
            {loading ? 'Building Your Magic Day...' : 'Generate Itinerary'}
          </button>
        </div>
      </div>

      {itinerary && (
        <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100 animate-in fade-in zoom-in-95 duration-700">
           <div className="bg-slate-900 p-8 text-white flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold">Your Optimized Day</h3>
                <p className="text-slate-400 text-sm">Created for {prefs.ageGroup} • {prefs.preference} focus</p>
              </div>
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                 <Calendar className="text-blue-400" />
              </div>
           </div>
           <div className="p-8">
              <div className="relative space-y-12 before:absolute before:inset-y-0 before:left-[11px] before:w-0.5 before:bg-slate-100">
                {itinerary.map((item, i) => (
                  <div key={i} className="relative pl-10">
                     <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-white border-4 border-disney-blue z-10"></div>
                     <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                        <span className="text-disney-blue font-black text-sm uppercase tracking-widest">{item.time}</span>
                        <div className="flex items-center gap-2 px-3 py-1 bg-green-50 text-green-600 text-[10px] font-bold rounded-full border border-green-100">
                           <Zap size={10} /> TIME SAVED: 15 MIN
                        </div>
                     </div>
                     <h4 className="text-xl font-bold text-slate-800 mb-2">{item.activity}</h4>
                     <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-slate-600 text-sm italic">
                        <span className="font-bold text-slate-400 not-italic mr-1">Pro Tip:</span> {item.tip}
                     </div>
                  </div>
                ))}
              </div>
              <div className="mt-16 text-center">
                 <button className="px-10 py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-xl hover:bg-slate-800 transition-colors flex items-center gap-2 mx-auto">
                    <CheckCircle2 size={18} /> Add All to My Day
                 </button>
              </div>
           </div>
        </div>
      )}

      {!itinerary && !loading && (
        <div className="text-center py-20">
           <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mx-auto text-blue-200 mb-6">
              <Sparkles size={48} />
           </div>
           <h3 className="text-xl font-bold text-slate-400">Your custom plan will appear here.</h3>
        </div>
      )}
    </div>
  );
};

export default PlannerPage;
