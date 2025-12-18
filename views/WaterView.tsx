import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface WaterProps {
  lang: Language;
}

const WaterView: React.FC<WaterProps> = ({ lang }) => {
  const t = (key: string) => TRANSLATIONS[key][lang];

  // Mock Data
  const consumptionData = Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    value: 120 + Math.random() * 80 + (i > 7 && i < 19 ? 100 : 0) // Peak usage during day
  }));

  const tankLevels = [
    { id: 'T-01', name: 'Main Reserve', level: 78, capacity: '50kL', status: 'normal' },
    { id: 'T-02', name: 'Cooling Feed', level: 45, capacity: '25kL', status: 'warning' },
    { id: 'T-03', name: 'Treatment A', level: 92, capacity: '10kL', status: 'normal' },
  ];

  const qualityData = [
    { name: 'pH', value: 7.2, range: '6.5-8.5', status: 'Good' },
    { name: 'Turbidity', value: 0.4, range: '< 1.0', status: 'Excellent' },
    { name: 'Hardness', value: 120, range: '100-150', status: 'Good' },
    { name: 'Chlorine', value: 0.8, range: '0.5-1.5', status: 'Good' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-cyan-500">water_drop</span>
            {t('water')}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Hydraulic Circuit B / Filtration Unit</p>
        </div>
        <div className="flex gap-2">
           <span className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20 text-xs font-bold uppercase tracking-wide">
              <span className="size-2 rounded-full bg-green-500 animate-pulse"></span>
              Pumps Active
           </span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Flow', val: '450', unit: 'kL', color: 'text-cyan-500', icon: 'waves' },
          { label: 'Avg Pressure', val: '4.2', unit: 'Bar', color: 'text-blue-500', icon: 'speed' },
          { label: 'Recycled', val: '32%', unit: 'Efficiency', color: 'text-green-500', icon: 'recycling' },
          { label: 'Est. Cost', val: '$1.2k', unit: 'Today', color: 'text-slate-500 dark:text-slate-400', icon: 'attach_money' },
        ].map((item, idx) => (
          <div key={idx} className="bg-surface-light dark:bg-surface-dark p-5 rounded-xl border border-slate-200 dark:border-white/5 relative overflow-hidden group">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-slate-500 font-medium">{item.label}</p>
                <div className="flex items-baseline gap-1 mt-1">
                   <h3 className={`text-2xl font-bold ${item.color.includes('slate') ? 'text-slate-900 dark:text-white' : item.color.replace('text-', 'dark:text-white ')}`}>{item.val}</h3>
                   <span className="text-xs text-slate-400">{item.unit}</span>
                </div>
              </div>
              <span className={`material-symbols-outlined ${item.color} opacity-20 text-3xl group-hover:scale-110 transition-transform`}>{item.icon}</span>
            </div>
            {/* Decorative progress bar */}
            <div className={`absolute bottom-0 left-0 h-1 bg-current opacity-10 w-full ${item.color}`}>
              <div className="h-full w-2/3 bg-current opacity-50" style={{ width: `${Math.random() * 50 + 40}%`}}></div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Consumption Chart */}
        <div className="lg:col-span-2 bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-slate-200 dark:border-white/5">
           <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-slate-900 dark:text-white">Water Consumption (L/min)</h3>
              <div className="flex gap-2">
                 <button className="p-1 rounded hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400 hover:text-cyan-500 transition-colors">
                    <span className="material-symbols-outlined text-[20px]">refresh</span>
                 </button>
              </div>
           </div>
           <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={consumptionData}>
                <defs>
                  <linearGradient id="colorWater" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} vertical={false} />
                <XAxis dataKey="time" stroke="#64748b" tick={{fill: '#64748b'}} tickLine={false} axisLine={false} interval={3} />
                <YAxis stroke="#64748b" tick={{fill: '#64748b'}} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f1524', borderColor: '#334155', color: '#fff', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="value" stroke="#06b6d4" strokeWidth={3} fillOpacity={1} fill="url(#colorWater)" />
              </AreaChart>
            </ResponsiveContainer>
           </div>
        </div>

        {/* Tank Levels Visualizer */}
        <div className="bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-slate-200 dark:border-white/5 flex flex-col">
            <h3 className="font-bold text-slate-900 dark:text-white mb-6">Tank Levels</h3>
            <div className="flex justify-around items-end h-full gap-4 pb-4">
              {tankLevels.map((tank) => (
                <div key={tank.id} className="flex flex-col items-center gap-2 w-full group cursor-pointer">
                   {/* Tank Container */}
                   <div className="relative w-full h-48 bg-slate-100 dark:bg-slate-800/50 rounded-lg overflow-hidden border border-slate-200 dark:border-white/10 group-hover:border-cyan-500/30 transition-colors">
                      {/* Grid lines on tank */}
                      <div className="absolute inset-0 flex flex-col justify-between py-2 opacity-10 pointer-events-none z-10">
                         <div className="w-full h-px bg-slate-500"></div>
                         <div className="w-full h-px bg-slate-500"></div>
                         <div className="w-full h-px bg-slate-500"></div>
                         <div className="w-full h-px bg-slate-500"></div>
                      </div>
                      
                      {/* Liquid */}
                      <div 
                        className={`absolute bottom-0 left-0 right-0 transition-all duration-1000 ease-in-out ${
                          tank.status === 'warning' ? 'bg-amber-500' : 'bg-cyan-500'
                        }`}
                        style={{ height: `${tank.level}%` }}
                      >
                         <div className="absolute top-0 left-0 right-0 h-2 bg-white/20 animate-pulse"></div>
                         {/* Bubbles animation effect */}
                         <div className="absolute bottom-0 left-2 w-1 h-1 bg-white/40 rounded-full animate-[ping_3s_infinite]"></div>
                         <div className="absolute bottom-4 right-4 w-2 h-2 bg-white/30 rounded-full animate-[ping_4s_infinite_0.5s]"></div>
                      </div>
                      
                      {/* Percentage Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center">
                         <span className="text-lg font-bold text-slate-900 dark:text-white drop-shadow-md z-20">{tank.level}%</span>
                      </div>
                   </div>
                   <div className="text-center">
                      <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{tank.id}</p>
                      <p className="text-[10px] text-slate-400">{tank.name}</p>
                   </div>
                </div>
              ))}
            </div>
        </div>

      </div>

      {/* Water Quality & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         {/* Quality Table */}
         <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-white/5 p-6">
            <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
               <span className="material-symbols-outlined text-purple-500">science</span>
               Water Quality Metrics
            </h3>
            <div className="overflow-x-auto">
               <table className="w-full text-sm text-left">
                  <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-white/5">
                     <tr>
                        <th className="px-4 py-3 rounded-l-lg">Parameter</th>
                        <th className="px-4 py-3">Value</th>
                        <th className="px-4 py-3">Reference</th>
                        <th className="px-4 py-3 rounded-r-lg text-right">Status</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                     {qualityData.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                           <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">{row.name}</td>
                           <td className="px-4 py-3 text-slate-600 dark:text-slate-300 font-bold">{row.value}</td>
                           <td className="px-4 py-3 text-slate-500 text-xs">{row.range}</td>
                           <td className="px-4 py-3 text-right">
                              <span className={`px-2 py-1 rounded text-xs font-bold ${
                                 row.status === 'Excellent' ? 'bg-green-500/10 text-green-500' : 'bg-blue-500/10 text-blue-500'
                              }`}>{row.status}</span>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         </div>

         {/* Alerts & Valve Status */}
         <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-white/5 p-6">
            <div className="flex justify-between items-center mb-4">
               <h3 className="font-bold text-slate-900 dark:text-white">Valve Status Matrix</h3>
               <span className="text-xs text-slate-500">Zone 4</span>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
               {['V-101', 'V-102', 'V-201', 'V-204'].map((valve, i) => (
                  <div key={i} className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all cursor-pointer ${
                     i === 1 
                     ? 'bg-red-500/10 border-red-500/30 text-red-500' 
                     : 'bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-300 hover:border-cyan-500/50'
                  }`}>
                     <span className="material-symbols-outlined text-3xl">valve</span>
                     <span className="text-xs font-bold">{valve}</span>
                     <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ${
                        i === 1 ? 'bg-red-500 text-white' : 'bg-green-500/20 text-green-600 dark:text-green-400'
                     }`}>
                        {i === 1 ? 'Error' : 'Open'}
                     </span>
                  </div>
               ))}
            </div>

            <div className="mt-6 p-4 rounded-lg bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-500/20 flex gap-3">
               <span className="material-symbols-outlined text-blue-500">info</span>
               <div>
                  <h4 className="text-sm font-bold text-blue-700 dark:text-blue-300">Scheduled Maintenance</h4>
                  <p className="text-xs text-blue-600/80 dark:text-blue-400 mt-1">Filtration Unit B requires filter replacement in 48 hours. Auto-switch to Reserve Line scheduled.</p>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default WaterView;