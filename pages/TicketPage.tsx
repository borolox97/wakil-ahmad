
import React, { useState } from 'react';
/* Added Sparkles icon to the imports to fix the error on line 124 */
import { QrCode, Ticket, Utensils, Calendar, Clock, ChevronRight, MoreHorizontal, CheckCircle2, Sparkles } from 'lucide-react';

const TicketPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'tickets' | 'rides' | 'dining'>('tickets');

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">My Reservations</h1>
        <p className="text-slate-500">Everything you need for your magic day in one place.</p>
      </div>

      {/* Segmented Control */}
      <div className="bg-slate-200 p-1.5 rounded-2xl flex">
        {[
          { id: 'tickets', label: 'Tickets', icon: Ticket },
          { id: 'rides', label: 'Rides', icon: Clock },
          { id: 'dining', label: 'Dining', icon: Utensils },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all ${
              activeTab === tab.id ? 'bg-white text-disney-blue shadow-md' : 'text-slate-600 hover:text-slate-800'
            }`}
          >
            <tab.icon size={18} />
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'tickets' && (
        <div className="space-y-6">
          {/* Main Park Ticket Card */}
          <div className="bg-white rounded-[2rem] shadow-xl overflow-hidden border border-slate-100 flex flex-col md:flex-row">
            <div className="bg-disney-blue p-8 flex flex-col items-center justify-center text-white md:w-64">
               <div className="bg-white p-4 rounded-2xl mb-4">
                  <QrCode size={120} className="text-slate-900" />
               </div>
               <div className="text-[10px] font-mono opacity-60">SDEP-MK-2024-X992</div>
            </div>
            <div className="p-8 flex-grow flex flex-col justify-between">
               <div>
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <div className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-1">Park Admission</div>
                      <h3 className="text-2xl font-bold text-slate-800">Magic Kingdom Park</h3>
                    </div>
                    <div className="px-3 py-1 bg-green-50 text-green-600 text-xs font-bold rounded-full border border-green-100">
                      ACTIVE
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-8 mb-8">
                    <div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase mb-1">Guest</div>
                      <div className="font-semibold">Mickey Mouse</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase mb-1">Date</div>
                      <div className="font-semibold">Nov 15, 2024</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase mb-1">Ticket Type</div>
                      <div className="font-semibold">1-Day Explorer</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase mb-1">Memory Maker</div>
                      <div className="font-semibold text-disney-blue">Included</div>
                    </div>
                  </div>
               </div>
               <button className="w-full py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl font-bold transition-colors">
                  Add to Wallet
               </button>
            </div>
          </div>
          <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100 flex items-start gap-4">
             <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-disney-blue shadow-sm">
                <Calendar size={20} />
             </div>
             <div>
                <h4 className="font-bold text-blue-900">Need to reschedule?</h4>
                <p className="text-sm text-blue-700/80 mb-3">You can change your park reservation date up to 24 hours before your visit without extra fees.</p>
                <button className="text-disney-blue text-sm font-bold flex items-center gap-1 hover:underline">
                  Manage Reservations <ChevronRight size={14} />
                </button>
             </div>
          </div>
        </div>
      )}

      {activeTab === 'rides' && (
        <div className="space-y-4">
          {[
            { name: "Pirates of the Caribbean", time: "1:45 PM - 2:45 PM", status: "Upcoming", type: "Genie+" },
            { name: "Space Mountain", time: "10:15 AM - 11:15 AM", status: "Used", type: "Individual Lightning Lane" },
          ].map((ride, i) => (
            <div key={i} className={`p-6 bg-white rounded-3xl border shadow-sm flex items-center justify-between ${ride.status === 'Used' ? 'opacity-60 border-slate-100' : 'border-slate-200'}`}>
              <div className="flex items-center gap-4">
                 <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${ride.status === 'Used' ? 'bg-slate-100 text-slate-400' : 'bg-purple-100 text-purple-600'}`}>
                    <Clock size={24} />
                 </div>
                 <div>
                    <div className="font-bold text-slate-800">{ride.name}</div>
                    <div className="text-sm text-slate-500">{ride.time}</div>
                    <div className="text-[10px] text-purple-500 font-bold uppercase tracking-wider">{ride.type}</div>
                 </div>
              </div>
              <div className="flex items-center gap-3">
                 {ride.status === 'Used' ? (
                   <CheckCircle2 className="text-green-500" />
                 ) : (
                   <button className="p-2 hover:bg-slate-50 rounded-full">
                     <MoreHorizontal size={20} className="text-slate-400" />
                   </button>
                 )}
              </div>
            </div>
          ))}
          <button className="w-full py-6 border-2 border-dashed border-slate-200 rounded-3xl text-slate-400 font-bold hover:border-disney-blue hover:text-disney-blue transition-all flex flex-col items-center gap-2">
            <Sparkles size={24} />
            <span>Book Next Attraction</span>
          </button>
        </div>
      )}

      {activeTab === 'dining' && (
        <div className="space-y-4 text-center py-20 bg-slate-100 rounded-[3rem]">
           <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto text-slate-300 mb-6 shadow-xl">
              <Utensils size={40} />
           </div>
           <h3 className="text-xl font-bold text-slate-800">No Dining Reservations Yet</h3>
           <p className="text-slate-500 max-w-xs mx-auto mb-8">Ready to eat? Discover top-rated restaurants and secure your table in seconds.</p>
           <button className="px-10 py-4 bg-disney-blue text-white rounded-2xl font-bold shadow-xl shadow-blue-500/30">
              Find a Table
           </button>
        </div>
      )}
    </div>
  );
};

export default TicketPage;
