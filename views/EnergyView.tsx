import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface EnergyProps {
  lang: Language;
}

const EnergyView: React.FC<EnergyProps> = ({ lang }) => {
  const t = (key: string) => TRANSLATIONS[key][lang];

  const data = Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    value: 500 + Math.random() * 500 + (i > 8 && i < 18 ? 400 : 0) // Peak hours
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{t('energy')}</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Plant A / Assembly Line 2</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Real-time Power', val: '1,240', unit: 'kW', color: 'text-primary' },
          { label: 'Daily Consumption', val: '28.5', unit: 'MWh', color: 'text-orange-500' },
          { label: 'Carbon Footprint', val: '12.4', unit: 'Tons', color: 'text-green-500' },
          { label: 'Power Factor', val: '0.98', unit: 'PF', color: 'text-purple-500' },
        ].map((item, idx) => (
          <div key={idx} className="bg-surface-light dark:bg-surface-dark p-5 rounded-xl border border-slate-200 dark:border-white/5 shadow-sm">
            <p className="text-sm text-slate-500 font-medium">{item.label}</p>
            <div className="flex items-baseline gap-1 mt-1">
               <h3 className={`text-2xl font-bold ${item.color.replace('text-', 'dark:text-white ')}`}>{item.val}</h3>
               <span className="text-xs text-slate-400">{item.unit}</span>
            </div>
            {idx === 0 && <div className="mt-2 h-1 w-full bg-primary/20 rounded-full overflow-hidden"><div className="h-full bg-primary w-3/4 animate-pulse"></div></div>}
          </div>
        ))}
      </div>

      <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-white/5 p-6 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-slate-900 dark:text-white">Power Demand Trend</h3>
           <div className="flex gap-2 bg-slate-100 dark:bg-white/5 p-1 rounded-lg">
             <button className="px-3 py-1 bg-white dark:bg-surface-darker text-slate-900 dark:text-white text-xs font-bold rounded shadow-sm">24H</button>
             <button className="px-3 py-1 text-slate-500 hover:text-slate-900 dark:hover:text-white text-xs font-medium transition-colors">7D</button>
           </div>
        </div>
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2B66FF" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#2B66FF" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} vertical={false} />
              <XAxis dataKey="time" stroke="#64748b" tick={{fill: '#64748b'}} tickLine={false} axisLine={false} interval={3} />
              <YAxis stroke="#64748b" tick={{fill: '#64748b'}} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f1524', borderColor: '#334155', color: '#fff', borderRadius: '8px' }}
                itemStyle={{ color: '#fff' }}
              />
              <Area type="monotone" dataKey="value" stroke="#2B66FF" strokeWidth={3} fillOpacity={1} fill="url(#colorVal)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-white/5 p-6">
            <h3 className="font-bold text-slate-900 dark:text-white mb-4">Top Consumers</h3>
            <table className="w-full text-sm">
              <thead className="text-slate-500 text-xs uppercase bg-slate-50 dark:bg-white/5">
                <tr>
                   <th className="px-4 py-2 text-left rounded-l-lg">Equipment</th>
                   <th className="px-4 py-2 text-left">Load</th>
                   <th className="px-4 py-2 text-right rounded-r-lg">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                <tr>
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">HVAC Unit 3</td>
                  <td className="px-4 py-3 text-slate-500">450 kW</td>
                  <td className="px-4 py-3 text-right"><span className="bg-red-500/10 text-red-500 text-xs px-2 py-1 rounded">High</span></td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">Compressor A</td>
                  <td className="px-4 py-3 text-slate-500">320 kW</td>
                  <td className="px-4 py-3 text-right"><span className="bg-green-500/10 text-green-500 text-xs px-2 py-1 rounded">Normal</span></td>
                </tr>
                 <tr>
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">Conveyor Belt</td>
                  <td className="px-4 py-3 text-slate-500">180 kW</td>
                  <td className="px-4 py-3 text-right"><span className="bg-orange-500/10 text-orange-500 text-xs px-2 py-1 rounded">Warning</span></td>
                </tr>
              </tbody>
            </table>
         </div>
         
         <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-white/5 p-6 flex flex-col items-center justify-center">
             <h3 className="font-bold text-slate-900 dark:text-white mb-6 w-full text-left">Sustainability Score</h3>
             <div className="relative size-40">
                <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                  <path className="text-slate-200 dark:text-surface-darker" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3"></path>
                  <path className="text-primary" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="85, 100" strokeLinecap="round" strokeWidth="3"></path>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold text-slate-900 dark:text-white">85</span>
                  <span className="text-xs text-slate-500">Good</span>
                </div>
              </div>
              <p className="text-center text-xs text-slate-500 mt-4">Based on efficiency & emissions</p>
         </div>
       </div>
    </div>
  );
};

export default EnergyView;