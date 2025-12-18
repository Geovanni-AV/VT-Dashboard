import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface AIProps {
  lang: Language;
}

const AIInsights: React.FC<AIProps> = ({ lang }) => {
  const t = (key: string) => TRANSLATIONS[key][lang];

  const insights = [
    {
      title: "Compressor B Power Spike",
      severity: "critical",
      time: "Today, 14:32",
      description: "Energy consumption exceeded the baseline by 15% between 14:00 and 16:00. This pattern correlates with potential valve leakage.",
      impact: "+$120/day Cost",
      icon: "trending_up"
    },
    {
      title: "Shift Drying Load",
      severity: "optimization",
      time: "Yesterday, 09:15",
      description: "Moving the main drying process to 22:00 could reduce your carbon footprint by 8% due to cleaner grid mix.",
      impact: "-12 Tons CO2e",
      icon: "eco"
    },
    {
      title: "HVAC Unit 4 Efficiency Drop",
      severity: "maintenance",
      time: "2 days ago",
      description: "Cooling efficiency has dropped by 4% over the last week. Filter replacement recommended.",
      impact: "Maintenance Req.",
      icon: "build"
    }
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
           <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">AI Insights & Recommendations</h2>
            <span className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">Beta</span>
           </div>
           <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">System Status: <span className="text-green-500 font-medium">Nominal</span> • 12 New Insights</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 dark:bg-surface-dark text-white rounded-lg text-sm font-medium hover:bg-opacity-90 transition-all">
          <span className="material-symbols-outlined text-[18px] animate-spin">refresh</span>
          Refresh
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
         <button className="px-4 py-2 rounded-full bg-primary text-white text-sm font-medium whitespace-nowrap">All Insights</button>
         <button className="px-4 py-2 rounded-full bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white text-sm font-medium whitespace-nowrap transition-colors">High Severity</button>
         <button className="px-4 py-2 rounded-full bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white text-sm font-medium whitespace-nowrap transition-colors">Energy</button>
         <button className="px-4 py-2 rounded-full bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white text-sm font-medium whitespace-nowrap transition-colors">Maintenance</button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
         <div className="xl:col-span-2 space-y-4">
            {insights.map((insight, idx) => (
              <div key={idx} className="bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-slate-200 dark:border-white/5 relative group hover:border-primary/50 cursor-pointer transition-all duration-300 shadow-sm">
                 {idx === 0 && <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-l-xl"></div>}
                 <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                    <div className="flex-1">
                       <div className="flex items-center gap-2 mb-2">
                          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                            insight.severity === 'critical' ? 'bg-red-500/10 text-red-500 border-red-500/20' : 
                            insight.severity === 'optimization' ? 'bg-green-500/10 text-green-500 border-green-500/20' :
                            'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'
                          }`}>
                            {insight.severity}
                          </span>
                          <span className="text-slate-400 text-xs">{insight.time}</span>
                       </div>
                       <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary transition-colors">{insight.title}</h3>
                       <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">{insight.description}</p>
                       <div className="flex items-center gap-4 text-xs font-medium">
                          <span className="flex items-center gap-1 text-slate-900 dark:text-white">
                             <span className={`material-symbols-outlined text-sm ${
                                insight.severity === 'critical' ? 'text-red-500' : 
                                insight.severity === 'optimization' ? 'text-green-500' : 'text-yellow-500'
                             }`}>{insight.icon}</span> 
                             {insight.impact}
                          </span>
                       </div>
                    </div>
                    <button className="p-2 rounded-lg bg-slate-100 dark:bg-white/5 text-slate-400 hover:text-primary transition-colors">
                       <span className="material-symbols-outlined">chevron_right</span>
                    </button>
                 </div>
              </div>
            ))}
         </div>

         {/* Right Details Panel */}
         <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-white/5 p-5 h-fit sticky top-6">
            <h4 className="font-bold text-sm uppercase text-slate-500 mb-4">Analysis Deep Dive</h4>
            <div className="bg-slate-50 dark:bg-background-dark rounded-lg p-4 border border-slate-200 dark:border-white/5 mb-4">
               <p className="text-xs text-slate-500 uppercase font-bold mb-1">Asset Context</p>
               <p className="text-slate-900 dark:text-white font-medium">Compressor B (Zone 2)</p>
               
               <div className="mt-4 flex gap-4">
                  <div className="flex-1 p-2 bg-slate-200 dark:bg-white/5 rounded">
                     <p className="text-[10px] text-slate-500">Baseline</p>
                     <p className="text-slate-900 dark:text-white font-bold">45 kWh</p>
                  </div>
                  <div className="flex-1 p-2 bg-slate-200 dark:bg-white/5 rounded border border-red-500/30">
                     <p className="text-[10px] text-slate-500">Observed</p>
                     <p className="text-red-500 font-bold">51.7 kWh</p>
                  </div>
               </div>
            </div>

            <div className="bg-primary/10 p-4 rounded-lg border border-primary/20 mb-4">
                <div className="flex gap-2">
                   <span className="material-symbols-outlined text-primary text-xl">smart_toy</span>
                   <div>
                      <p className="text-slate-900 dark:text-white text-sm font-bold">AI Recommendation</p>
                      <p className="text-slate-500 dark:text-slate-300 text-xs mt-1 leading-relaxed">Check discharge valve on Cylinder 2. Vibration sensors detected minor oscillation. (94% Conf.)</p>
                   </div>
                </div>
            </div>
            
            <button className="w-full py-2 bg-slate-900 dark:bg-surface-darker hover:bg-primary text-white text-sm font-bold rounded-lg transition-colors border border-slate-700 dark:border-white/10">
               Share Analysis
            </button>
         </div>
      </div>
    </div>
  );
};

export default AIInsights;