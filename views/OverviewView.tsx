import React from 'react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface OverviewProps {
  lang: Language;
}

const OverviewView: React.FC<OverviewProps> = ({ lang }) => {
  const t = (key: string) => TRANSLATIONS[key][lang];

  const barData = [
    { name: 'Line A', elec: 4000, water: 2400, gas: 2400 },
    { name: 'Line B', elec: 3000, water: 1398, gas: 2210 },
    { name: 'Line C', elec: 2000, water: 9800, gas: 2290 },
    { name: 'Line D', elec: 2780, water: 3908, gas: 2000 },
  ];

  const KPICard = ({ title, value, unit, change, icon, color, trend }: any) => (
    <div className="bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-slate-200 dark:border-white/5 relative overflow-hidden group hover:border-primary/30 transition-all duration-300">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{title}</p>
          <div className="flex items-baseline gap-1 mt-1">
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white">{value}</h3>
            <span className="text-slate-400 text-sm">{unit}</span>
          </div>
        </div>
        <div className={`p-3 rounded-xl ${color} bg-opacity-10 text-opacity-100`}>
          <span className={`material-symbols-outlined text-2xl ${color.replace('bg-', 'text-')}`}>{icon}</span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className={`flex items-center px-1.5 py-0.5 rounded text-xs font-bold ${trend === 'up' ? 'bg-success/10 text-success' : trend === 'down' ? 'bg-success/10 text-success' : 'bg-slate-100 dark:bg-white/10 text-slate-500'}`}>
          <span className="material-symbols-outlined text-[14px] mr-1">
            {trend === 'up' ? 'trending_up' : trend === 'down' ? 'trending_down' : 'remove'}
          </span>
          {change}
        </span>
        <span className="text-slate-400 text-xs">vs. prev</span>
      </div>
      <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-${color.replace('bg-', '')}-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{t('overview')}</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Real-time monitoring across all zones.</p>
        </div>
        <div className="flex gap-2">
           <button className="px-4 py-2 bg-slate-200 dark:bg-white/5 rounded-lg text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-white/10 transition-colors">
            {t('last24')}
          </button>
          <button className="px-4 py-2 bg-primary hover:bg-primary-hover rounded-lg text-white text-sm font-semibold shadow-lg shadow-primary/25 transition-all flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">download</span>
            {t('export')}
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <KPICard title="Total Energy" value="14,205" unit="MWh" change="2.4%" icon="bolt" color="bg-blue-500" trend="up" />
        <KPICard title="Water Usage" value="450" unit="kL" change="-1.2%" icon="water_drop" color="bg-cyan-500" trend="down" />
        <KPICard title="Gas Volume" value="12,000" unit="m³" change="0.5%" icon="propane" color="bg-orange-500" trend="up" />
        <KPICard title="Carbon" value="5,200" unit="tCO2e" change="0.0%" icon="eco" color="bg-green-500" trend="flat" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-slate-200 dark:border-white/5">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">{t('productionLine')}</h3>
             <div className="flex gap-2">
               <span className="flex items-center text-xs text-slate-500"><span className="w-2 h-2 rounded-full bg-blue-500 mr-1"></span>Elec</span>
               <span className="flex items-center text-xs text-slate-500"><span className="w-2 h-2 rounded-full bg-cyan-500 mr-1"></span>Water</span>
               <span className="flex items-center text-xs text-slate-500"><span className="w-2 h-2 rounded-full bg-orange-500 mr-1"></span>Gas</span>
             </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} barGap={0}>
                <XAxis dataKey="name" stroke="#64748b" tick={{fill: '#64748b'}} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                />
                <Bar dataKey="elec" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="water" fill="#06b6d4" radius={[4, 4, 0, 0]} />
                <Bar dataKey="gas" fill="#f97316" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Side Panels */}
        <div className="flex flex-col gap-6">
            {/* Net Zero Goal */}
           <div className="bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-slate-200 dark:border-white/5 flex flex-col items-center justify-center relative overflow-hidden">
              <h3 className="absolute top-6 left-6 font-bold text-slate-900 dark:text-white">{t('netZero')}</h3>
              <div className="relative size-48 mt-8">
                <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                  <path className="text-slate-200 dark:text-slate-700" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3"></path>
                  <path className="text-green-500" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="75, 100" strokeLinecap="round" strokeWidth="3"></path>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-black text-slate-900 dark:text-white">75%</span>
                  <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Progress</span>
                </div>
              </div>
           </div>
           
           {/* Alerts */}
           <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-white/5 flex-1 flex flex-col overflow-hidden">
             <div className="p-4 border-b border-slate-200 dark:border-white/5 flex justify-between items-center bg-slate-50 dark:bg-white/5">
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{t('systemAlerts')}</h3>
                <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">2 NEW</span>
             </div>
             <div className="p-2 space-y-1">
                <div className="flex gap-3 p-3 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer transition-colors">
                   <span className="material-symbols-outlined text-warning mt-0.5">warning</span>
                   <div>
                      <p className="text-xs font-bold text-slate-800 dark:text-white">Voltage Spike Detected</p>
                      <p className="text-[10px] text-slate-500">Sector 4 - Heavy Machinery</p>
                   </div>
                   <span className="text-[10px] text-slate-400 ml-auto">2m ago</span>
                </div>
                <div className="flex gap-3 p-3 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer transition-colors">
                   <span className="material-symbols-outlined text-blue-400 mt-0.5">info</span>
                   <div>
                      <p className="text-xs font-bold text-slate-800 dark:text-white">Water Pressure Low</p>
                      <p className="text-[10px] text-slate-500">Cooling System B</p>
                   </div>
                   <span className="text-[10px] text-slate-400 ml-auto">15m ago</span>
                </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default OverviewView;