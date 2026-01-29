
import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell, PieChart, Pie
} from 'recharts';
import { Users, TrendingUp, AlertTriangle, ShieldCheck, Download, MoreVertical, Search, Filter } from 'lucide-react';
import { CROWD_HISTORY, RIDES } from '../constants';

const AdminPage: React.FC = () => {
  const data = CROWD_HISTORY;
  const rideData = RIDES.map(r => ({ name: r.name, value: r.popularityScore }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-800">Operational Oversight</h1>
          <p className="text-slate-500">Live system diagnostics and visitor analytics for Magic Kingdom.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 font-bold text-sm flex items-center gap-2 hover:bg-slate-50">
            <Download size={16} /> Export Data
          </button>
          <button className="px-5 py-2.5 bg-slate-900 text-white rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-slate-800">
            System Settings
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Visitors', val: '42,501', trend: '+12%', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Peak Wait Time', val: '120m', trend: '-5%', icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
          { label: 'Service Alerts', val: '2 Active', trend: 'Stable', icon: AlertTriangle, color: 'text-orange-600', bg: 'bg-orange-50' },
          { label: 'System Health', val: 'Optimal', trend: '99.9%', icon: ShieldCheck, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className={`${stat.bg} ${stat.color} w-10 h-10 rounded-xl flex items-center justify-center`}>
                <stat.icon size={20} />
              </div>
              <div className={`text-xs font-bold px-2 py-1 rounded-full ${stat.trend.startsWith('+') ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'}`}>
                {stat.trend}
              </div>
            </div>
            <div className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">{stat.label}</div>
            <div className="text-2xl font-black text-slate-800">{stat.val}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
             <h3 className="text-xl font-bold">Visitor Flow Trends (24h)</h3>
             <div className="flex gap-2">
                <button className="px-3 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold rounded-lg hover:bg-slate-200">HOURLY</button>
                <button className="px-3 py-1 bg-white text-slate-400 text-[10px] font-bold rounded-lg border border-slate-100 hover:border-slate-200">DAILY</button>
             </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorDensity" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0066cc" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#0066cc" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} 
                  cursor={{stroke: '#cbd5e1', strokeWidth: 2}}
                />
                <Area type="monotone" dataKey="density" stroke="#0066cc" strokeWidth={3} fillOpacity={1} fill="url(#colorDensity)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Heatmap Overlay Mock */}
        <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white">
           <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold">Crowd Heatmap</h3>
              <div className="p-2 bg-white/10 rounded-lg"><Filter size={16} /></div>
           </div>
           <div className="aspect-square bg-white/5 rounded-3xl relative overflow-hidden border border-white/10 mb-6">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
              {/* Fake heat spots */}
              <div className="absolute top-1/4 left-1/4 w-20 h-20 bg-red-500/40 rounded-full blur-2xl animate-pulse"></div>
              <div className="absolute bottom-1/3 right-1/4 w-32 h-32 bg-orange-500/30 rounded-full blur-3xl animate-pulse delay-500"></div>
              <div className="absolute top-1/2 left-1/2 w-16 h-16 bg-yellow-500/40 rounded-full blur-xl animate-pulse delay-1000"></div>
              
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <p className="text-[10px] font-mono opacity-40 rotate-12">PARK TOPOGRAPHY ACTIVE</p>
              </div>
           </div>
           <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                 <span className="text-slate-400">High Density Areas</span>
                 <span className="text-red-400 font-bold">Tomorrowland</span>
              </div>
              <div className="h-1 w-full bg-white/5 rounded-full">
                 <div className="h-full bg-red-500 w-[85%] rounded-full"></div>
              </div>
              <div className="flex justify-between items-center text-xs">
                 <span className="text-slate-400">Underutilized Areas</span>
                 <span className="text-green-400 font-bold">Liberty Square</span>
              </div>
              <div className="h-1 w-full bg-white/5 rounded-full">
                 <div className="h-full bg-green-500 w-[20%] rounded-full"></div>
              </div>
           </div>
        </div>
      </div>

      {/* Detailed Logs/Table */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
           <h3 className="text-xl font-bold">Ride Utilization Status</h3>
           <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input type="text" placeholder="Search rides..." className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none w-full md:w-64" />
           </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400">
              <tr>
                <th className="px-8 py-4">Attraction</th>
                <th className="px-8 py-4">Wait Time</th>
                <th className="px-8 py-4">Load Factor</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {RIDES.slice(0, 5).map((ride, i) => (
                <tr key={ride.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-8 py-5">
                    <div className="font-bold text-slate-800">{ride.name}</div>
                    <div className="text-xs text-slate-400">{ride.location}</div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="font-mono font-bold text-slate-600">{ride.waitTime}m</span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                       <div className="flex-grow h-1.5 bg-slate-100 rounded-full max-w-[100px]">
                          <div className="h-full bg-disney-blue rounded-full" style={{ width: `${ride.popularityScore}%` }}></div>
                       </div>
                       <span className="text-xs font-bold text-slate-500">{ride.popularityScore}%</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                     <span className="px-2 py-1 bg-green-50 text-green-600 text-[10px] font-bold rounded-full border border-green-100">NOMINAL</span>
                  </td>
                  <td className="px-8 py-5">
                     <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors">
                        <MoreVertical size={18} />
                     </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
