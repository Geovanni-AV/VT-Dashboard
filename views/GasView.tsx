import React, { useState, useEffect, useMemo } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, ComposedChart, Line, Legend, CartesianGrid, Sector
} from 'recharts';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface GasProps {
  lang: Language;
}

type TimeRange = '24h' | '7d' | '30d' | '1y';

// Custom render for Active Shape in Pie Chart
const renderActiveShape = (props: any) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill, payload, percent, value } = props;
  return (
    <g>
      <text x={cx} y={cy} dy={-10} textAnchor="middle" fill={fill} className="text-xl font-bold dark:fill-white fill-slate-900">
        {payload.name}
      </text>
      <text x={cx} y={cy} dy={15} textAnchor="middle" fill="#94a3b8" className="text-sm">
        {`${(percent * 100).toFixed(0)}%`}
      </text>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 6}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
      <Sector
        cx={cx}
        cy={cy}
        startAngle={startAngle}
        endAngle={endAngle}
        innerRadius={innerRadius - 6}
        outerRadius={innerRadius}
        fill={fill}
      />
    </g>
  );
};

const GasView: React.FC<GasProps> = ({ lang }) => {
  const t = (key: string) => TRANSLATIONS[key][lang];
  
  // State
  const [timeRange, setTimeRange] = useState<TimeRange>('24h');
  const [leakMode, setLeakMode] = useState(false);
  
  // Pie Chart States
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeEqIndex, setActiveEqIndex] = useState(0);

  // Filters State
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedLine, setSelectedLine] = useState('General');
  const [selectedEquipment, setSelectedEquipment] = useState('General');
  
  // Real-time simulated values
  const [liveFlow, setLiveFlow] = useState(482.5);
  const [livePressure, setLivePressure] = useState(4.21);
  const [liveTemp, setLiveTemp] = useState(62.4);
  const [accumulatedFlow, setAccumulatedFlow] = useState(12450);

  // Simulated Live Data Updates (MQTT Effect)
  useEffect(() => {
    const interval = setInterval(() => {
      // Random fluctuation
      const flowFluctuation = (Math.random() - 0.5) * 15;
      const pressFluctuation = (Math.random() - 0.5) * 0.1;
      const tempFluctuation = (Math.random() - 0.5) * 0.5;
      
      // Leak mode logic
      const leakFlowAdd = leakMode ? 120 + (Math.random() * 30) : 0;
      const leakPressDrop = leakMode ? -0.6 : 0;
      const leakTempRise = leakMode ? -2.5 : 0; // Expansion cooling effect

      const newFlow = Number((482.5 + flowFluctuation + leakFlowAdd).toFixed(1));
      setLiveFlow(newFlow);
      setLivePressure(prev => Number((4.21 + pressFluctuation + leakPressDrop).toFixed(2)));
      setLiveTemp(prev => Number((62.4 + tempFluctuation + leakTempRise).toFixed(1)));
      
      // Increment accumulated flow based on instant flow (simulated)
      setAccumulatedFlow(prev => prev + (newFlow / 3600)); // adding flow per second approx

    }, 2000);

    return () => clearInterval(interval);
  }, [leakMode]);

  // Data Generation for Charts and Table
  const historicalData = useMemo(() => {
    const points = timeRange === '24h' ? 24 : timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 12;
    const baseFlow = 450;
    const basePress = 4.2;
    const baseTemp = 60;
    
    return Array.from({ length: points }, (_, i) => {
      let label = '';
      if (timeRange === '24h') label = `${i}:00`;
      if (timeRange === '7d') label = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i];
      if (timeRange === '30d') label = `${i + 1}`;
      if (timeRange === '1y') label = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i];

      // Trends
      const progress = i / points;
      const flow = baseFlow * (1 + Math.sin(progress * Math.PI)) + (Math.random() * 50);
      const acc = (baseFlow * i) + flow; 
      const pressure = basePress + (Math.cos(progress * Math.PI) * 0.2) + (Math.random() * 0.1);
      const temp = baseTemp + (Math.sin(progress * Math.PI) * 5) + (Math.random() * 2);

      // Cost and Carbon calculations
      const cost = acc * 0.15; // approx cost factor
      const carbon = acc * 0.002; // approx carbon factor

      return {
        name: label,
        flow: Math.round(flow + (leakMode && i > points - 3 ? 150 : 0)),
        target: Math.round(baseFlow * (1 + Math.sin(progress * Math.PI)) * 1.1),
        accFlow: Math.round(acc),
        pressure: Number(pressure.toFixed(2)),
        temp: Number(temp.toFixed(1)),
        cost: Number(cost.toFixed(2)),
        carbon: Number(carbon.toFixed(2))
      };
    });
  }, [timeRange, leakMode]);

  // Donut Chart Data - Area
  const areaData = [
    { name: 'Boilers', value: 40, color: '#2B66FF' },
    { name: 'Furnaces', value: 25, color: '#6366f1' },
    { name: 'Heating', value: 20, color: '#a855f7' },
    { name: 'Auxiliary', value: 15, color: '#94a3b8' },
  ];

  // Donut Chart Data - Equipment
  const equipmentShareData = [
    { name: 'Main Boiler 1', value: 35, color: '#0ea5e9' },
    { name: 'Furnace A', value: 30, color: '#f59e0b' },
    { name: 'Oven B', value: 20, color: '#10b981' },
    { name: 'Dryer X', value: 15, color: '#64748b' },
  ];

  const onPieEnter = (_: any, index: number) => {
    setActiveIndex(index);
  };
  
  const onEqPieEnter = (_: any, index: number) => {
    setActiveEqIndex(index);
  };

  // Equipment Status Data
  const equipmentData = [
    { name: 'Main Boiler 1', type: 'propane_tank', status: 'Active', flow: '210.5 m³/h', pressure: '4.2 bar', eff: 94, color: 'blue' },
    { name: 'Furnace A', type: 'local_fire_department', status: 'Active', flow: '145.2 m³/h', pressure: '4.1 bar', eff: 88, color: 'orange' },
    { name: 'Cogen Unit', type: 'heat', status: 'Standby', flow: '42.0 m³/h', pressure: '4.2 bar', eff: 0, color: 'slate' },
  ];

  // Report PDF Download Handler
  const downloadReport = () => {
    window.print();
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in font-sans pb-10 print:p-0">
      
      {/* Title */}
      <div className="flex flex-col items-center gap-4 mb-2">
        <h1 className="text-3xl font-bold text-center text-slate-900 dark:text-white uppercase tracking-tight">
            {t('generalGas')}
        </h1>
        
        {/* Top Filters */}
        <div className="flex flex-wrap items-center justify-center gap-4 bg-white dark:bg-surface-dark p-2 rounded-xl shadow-sm border border-slate-200 dark:border-white/5 print:hidden">
            
            {/* Date Filters */}
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-white/5 p-1 rounded-lg">
                {(['24h', '7d', '30d', '1y'] as TimeRange[]).map(range => (
                    <button 
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${
                        timeRange === range 
                        ? 'bg-white dark:bg-surface-darker text-primary shadow-sm' 
                        : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                    }`}
                    >
                    {range === '24h' ? t('day') : range === '7d' ? t('week') : range === '30d' ? t('month') : t('year')}
                    </button>
                ))}
            </div>
            
            <div className="h-6 w-px bg-slate-200 dark:bg-white/10 hidden sm:block"></div>

            {/* Production Line Filter */}
            <div className="flex flex-col">
                <span className="text-[10px] text-slate-500 font-bold ml-1">{t('prodLine')}</span>
                <select 
                    value={selectedLine}
                    onChange={(e) => setSelectedLine(e.target.value)}
                    className="bg-slate-100 dark:bg-white/5 border-none rounded-lg px-3 py-1 text-xs text-slate-900 dark:text-white focus:ring-1 focus:ring-primary cursor-pointer"
                >
                    <option value="General">{t('general')}</option>
                    <option value="Line A">Line A</option>
                    <option value="Line B">Line B</option>
                    <option value="Line C">Line C</option>
                </select>
            </div>

            {/* Equipment Filter */}
            <div className="flex flex-col">
                <span className="text-[10px] text-slate-500 font-bold ml-1">{t('equipment')}</span>
                <select 
                    value={selectedEquipment}
                    onChange={(e) => setSelectedEquipment(e.target.value)}
                    className="bg-slate-100 dark:bg-white/5 border-none rounded-lg px-3 py-1 text-xs text-slate-900 dark:text-white focus:ring-1 focus:ring-primary cursor-pointer"
                >
                    <option value="General">{t('general')}</option>
                    <option value="Boilers">Boilers</option>
                    <option value="Furnaces">Furnaces</option>
                    <option value="Ovens">Ovens</option>
                </select>
            </div>

            <div className="h-6 w-px bg-slate-200 dark:bg-white/10 hidden sm:block"></div>

            {/* Custom Date Inputs */}
            <div className="flex gap-2 items-center">
                <div className="flex flex-col">
                    <span className="text-[10px] text-slate-500 font-bold ml-1">{t('startDate')}</span>
                    <input 
                        type="date" 
                        value={startDate} 
                        onChange={(e) => setStartDate(e.target.value)}
                        className="bg-slate-100 dark:bg-white/5 border-none rounded-lg px-2 py-1 text-xs text-slate-900 dark:text-white focus:ring-1 focus:ring-primary"
                    />
                </div>
                <div className="flex flex-col">
                    <span className="text-[10px] text-slate-500 font-bold ml-1">{t('endDate')}</span>
                    <input 
                        type="date" 
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="bg-slate-100 dark:bg-white/5 border-none rounded-lg px-2 py-1 text-xs text-slate-900 dark:text-white focus:ring-1 focus:ring-primary"
                    />
                </div>
            </div>
        </div>
      </div>

      {/* Control Bar (Simulation & ranges) */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white dark:bg-surface-dark p-4 rounded-xl border border-slate-200 dark:border-white/5 shadow-sm print:hidden">
        <div className="flex items-center gap-4">
           <div className="flex items-center gap-2 text-sm text-slate-500">
              <span className="hover:text-primary cursor-pointer">{t('plantA')}</span> / 
              <span className="hover:text-primary cursor-pointer">{t('mainLine')}</span> / 
              <span className="text-primary font-bold">{t('realTime')}</span>
           </div>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-3">
           <button 
             onClick={downloadReport}
             className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg text-sm font-bold shadow-lg shadow-primary/20 transition-all"
           >
             <span className="material-symbols-outlined text-[20px]">picture_as_pdf</span>
             {t('downloadReport')}
           </button>
           <button 
             onClick={() => setLeakMode(!leakMode)}
             className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${
               leakMode 
               ? 'bg-red-500 text-white shadow-lg shadow-red-500/30 animate-pulse' 
               : 'bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-red-500/10 hover:text-red-500'
             }`}
           >
             <span className="material-symbols-outlined text-[18px]">{leakMode ? 'warning' : 'science'}</span>
             {leakMode ? t('leakDetected') : t('simulateLeak')}
           </button>
           <div className="flex items-center gap-2 px-3 py-2 bg-emerald-500/10 text-emerald-600 dark:text-emerald-500 rounded-lg text-sm font-medium">
             <span className="relative flex h-2 w-2">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
               <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
             </span>
             <span>{t('liveData')}</span>
           </div>
        </div>
      </div>

      {/* Main KPI Grid - Flow, Pressure, Temp */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* KPI 1: Instant Flow */}
        <div className="bg-white dark:bg-surface-dark rounded-xl p-6 border border-slate-200 dark:border-white/5 shadow-sm relative group overflow-hidden">
            <div className="flex justify-between items-start z-10 relative">
                <div>
                    <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">{t('instantFlow')}</p>
                    <div className="flex items-baseline gap-2 mt-2">
                        <h3 className={`text-4xl font-bold tracking-tight ${leakMode ? 'text-red-500' : 'text-slate-900 dark:text-white'}`}>
                          {liveFlow}
                        </h3>
                        <span className="text-lg font-medium text-slate-500">m³/h</span>
                    </div>
                </div>
                <div className={`p-3 rounded-full ${leakMode ? 'bg-red-500/10 text-red-500' : 'bg-primary/10 text-primary'}`}>
                   <span className="material-symbols-outlined text-3xl">air</span>
                </div>
            </div>
            {leakMode && <div className="absolute bottom-0 left-0 w-full h-1 bg-red-500 animate-pulse"></div>}
        </div>

        {/* KPI 2: Pressure (Icon Updated to Manometer/Gas Meter) */}
        <div className="bg-white dark:bg-surface-dark rounded-xl p-6 border border-slate-200 dark:border-white/5 shadow-sm relative group overflow-hidden">
            <div className="flex justify-between items-start z-10 relative">
                <div>
                    <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">{t('pressure')}</p>
                    <div className="flex items-baseline gap-2 mt-2">
                        <h3 className={`text-4xl font-bold tracking-tight ${livePressure < 3.8 ? 'text-red-500' : 'text-slate-900 dark:text-white'}`}>
                          {livePressure}
                        </h3>
                        <span className="text-lg font-medium text-slate-500">bar</span>
                    </div>
                </div>
                <div className={`p-3 rounded-full ${livePressure < 3.8 ? 'bg-red-500/10 text-red-500' : 'bg-yellow-500/10 text-yellow-500'}`}>
                   <span className="material-symbols-outlined text-3xl">gas_meter</span>
                </div>
            </div>
        </div>

        {/* KPI 3: Temperature */}
        <div className="bg-white dark:bg-surface-dark rounded-xl p-6 border border-slate-200 dark:border-white/5 shadow-sm relative group overflow-hidden">
            <div className="flex justify-between items-start z-10 relative">
                <div>
                    <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">{t('temperature')}</p>
                    <div className="flex items-baseline gap-2 mt-2">
                        <h3 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                          {liveTemp}
                        </h3>
                        <span className="text-lg font-medium text-slate-500">°C</span>
                    </div>
                </div>
                <div className="p-3 rounded-full bg-orange-500/10 text-orange-500">
                   <span className="material-symbols-outlined text-3xl">thermostat</span>
                </div>
            </div>
        </div>
      </div>

      {/* Secondary KPI Grid - Accumulated Flow, Carbon, Cost, ALERTS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          
           {/* Accumulated Flow KPI */}
           <div className="bg-white dark:bg-surface-dark rounded-xl p-5 border border-slate-200 dark:border-white/5 shadow-sm flex flex-col justify-between">
              <div className="flex justify-between items-start mb-2">
                  <div>
                      <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">{t('accFlow')}</p>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                          {Math.floor(accumulatedFlow).toLocaleString()} <span className="text-sm font-normal text-slate-500">m³</span>
                      </h3>
                  </div>
                  <span className="material-symbols-outlined text-cyan-500 text-2xl">propane_tank</span>
              </div>
              <div className="h-[60px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={historicalData}>
                          <defs>
                              <linearGradient id="accFlowGradient" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                              </linearGradient>
                          </defs>
                          <Area type="monotone" dataKey="accFlow" stroke="#06b6d4" strokeWidth={2} fill="url(#accFlowGradient)" />
                      </AreaChart>
                  </ResponsiveContainer>
              </div>
          </div>

          {/* Carbon Footprint */}
          <div className="bg-white dark:bg-surface-dark rounded-xl p-5 border border-slate-200 dark:border-white/5 shadow-sm flex flex-col justify-between">
              <div className="flex justify-between items-start mb-2">
                  <div>
                      <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">{t('generatedCarbon')}</p>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                          {(accumulatedFlow * 0.0021).toFixed(2)} <span className="text-sm font-normal text-slate-500">tCO₂e</span>
                      </h3>
                  </div>
                  <span className="material-symbols-outlined text-green-500 text-2xl">eco</span>
              </div>
              <div className="h-[60px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={historicalData}>
                          <defs>
                              <linearGradient id="carbonGradient" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                              </linearGradient>
                          </defs>
                          <Area type="monotone" dataKey="carbon" stroke="#22c55e" strokeWidth={2} fill="url(#carbonGradient)" />
                      </AreaChart>
                  </ResponsiveContainer>
              </div>
          </div>

          {/* Economic Cost */}
          <div className="bg-white dark:bg-surface-dark rounded-xl p-5 border border-slate-200 dark:border-white/5 shadow-sm flex flex-col justify-between">
              <div className="flex justify-between items-start mb-2">
                  <div>
                      <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">{t('economicCost')}</p>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                          ${(accumulatedFlow * 0.15).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                      </h3>
                  </div>
                  <span className="material-symbols-outlined text-blue-500 text-2xl">attach_money</span>
              </div>
              <div className="h-[60px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={historicalData}>
                          <defs>
                              <linearGradient id="costGradient" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                              </linearGradient>
                          </defs>
                          <Area type="monotone" dataKey="cost" stroke="#3b82f6" strokeWidth={2} fill="url(#costGradient)" />
                      </AreaChart>
                  </ResponsiveContainer>
              </div>
          </div>

          {/* Active Alerts Indicator (Re-added here) */}
          <div className={`rounded-xl p-5 border shadow-sm flex flex-col justify-center items-center gap-2 transition-colors duration-500 ${
              leakMode 
              ? 'bg-red-500 dark:bg-red-900/20 border-red-500/50' 
              : 'bg-white dark:bg-surface-dark border-slate-200 dark:border-white/5'
          }`}>
              <div className={`p-3 rounded-full flex items-center justify-center ${
                  leakMode ? 'bg-white/20 text-white animate-pulse' : 'bg-green-100 dark:bg-green-900/20 text-green-500'
              }`}>
                  <span className="material-symbols-outlined text-3xl">
                      {leakMode ? 'warning' : 'check_circle'}
                  </span>
              </div>
              <p className={`text-xs font-bold uppercase tracking-wider ${leakMode ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`}>
                  {t('activeAlerts')}
              </p>
              <h3 className={`text-3xl font-bold ${leakMode ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                  {leakMode ? '3' : '0'}
              </h3>
              {leakMode && <span className="text-[10px] text-white/80 font-bold bg-white/10 px-2 py-0.5 rounded">CRITICAL</span>}
          </div>

      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Historical Trend Chart - Now takes 50% width on Large screens */}
          <div className="lg:col-span-2 bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-white/5 shadow-sm p-6 flex flex-col">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                  <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                          {t('consumption')}
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{t('historicalTrend')}</p>
                  </div>
              </div>

              <div className="h-[320px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={historicalData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="consumptionGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#2B66FF" stopOpacity={0.4}/>
                                <stop offset="95%" stopColor="#2B66FF" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="leakGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4}/>
                                <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <XAxis 
                          dataKey="name" 
                          stroke="#64748b" 
                          tick={{fill: '#64748b', fontSize: 12}} 
                          tickLine={false} 
                          axisLine={false} 
                          interval={timeRange === '24h' ? 3 : 0}
                        />
                        <YAxis 
                          stroke="#64748b" 
                          tick={{fill: '#64748b', fontSize: 12}} 
                          tickLine={false} 
                          axisLine={false} 
                        />
                        <Tooltip 
                            contentStyle={{ backgroundColor: '#0f1524', borderColor: '#334155', color: '#fff', borderRadius: '8px' }}
                            itemStyle={{ color: '#fff' }}
                            cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '5 5' }}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="target" 
                          stroke="#94a3b8" 
                          strokeWidth={2} 
                          strokeDasharray="5 5" 
                          fill="none" 
                        />
                        <Area 
                          type="monotone" 
                          dataKey="flow" 
                          stroke={leakMode ? "#ef4444" : "#2B66FF"} 
                          strokeWidth={3} 
                          fillOpacity={1} 
                          fill={leakMode ? "url(#leakGradient)" : "url(#consumptionGradient)"} 
                          animationDuration={1000}
                        />
                    </AreaChart>
                </ResponsiveContainer>
              </div>
          </div>

          {/* Donut Chart (Area Distribution) - INTERACTIVE */}
          <div className="lg:col-span-1 bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-white/5 shadow-sm flex flex-col overflow-hidden h-full">
              <div className="p-5 border-b border-slate-100 dark:border-white/5 bg-slate-50 dark:bg-surface-darker/50">
                  <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-[20px]">pie_chart</span>
                      {t('consByArea')}
                  </h3>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-center gap-6">
                  <div className="relative w-full h-48 mx-auto">
                      <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                              <Pie
                                  activeIndex={activeIndex}
                                  activeShape={renderActiveShape}
                                  data={areaData}
                                  cx="50%"
                                  cy="50%"
                                  innerRadius={50}
                                  outerRadius={70}
                                  paddingAngle={5}
                                  dataKey="value"
                                  onMouseEnter={onPieEnter}
                                  {...{ activeIndex, activeShape: renderActiveShape } as any}
                              >
                                  {areaData.map((entry, index) => (
                                      <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                                  ))}
                              </Pie>
                          </PieChart>
                      </ResponsiveContainer>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                      {areaData.map((item, idx) => (
                          <div 
                            key={idx} 
                            className={`flex items-center justify-between text-xs p-1.5 rounded-lg cursor-pointer transition-colors ${activeIndex === idx ? 'bg-slate-100 dark:bg-white/5' : ''}`}
                            onMouseEnter={() => setActiveIndex(idx)}
                          >
                              <div className="flex items-center gap-2">
                                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                                  <span className="text-slate-600 dark:text-slate-300">{item.name}</span>
                              </div>
                              <span className="font-bold text-slate-900 dark:text-white">{item.value}%</span>
                          </div>
                      ))}
                  </div>
              </div>
          </div>

           {/* Donut Chart (EQUIPMENT Distribution) - NEW */}
           <div className="lg:col-span-1 bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-white/5 shadow-sm flex flex-col overflow-hidden h-full">
              <div className="p-5 border-b border-slate-100 dark:border-white/5 bg-slate-50 dark:bg-surface-darker/50">
                  <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <span className="material-symbols-outlined text-orange-500 text-[20px]">donut_large</span>
                      {t('consByEq')}
                  </h3>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-center gap-6">
                  <div className="relative w-full h-48 mx-auto">
                      <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                              <Pie
                                  activeIndex={activeEqIndex}
                                  activeShape={renderActiveShape}
                                  data={equipmentShareData}
                                  cx="50%"
                                  cy="50%"
                                  innerRadius={50}
                                  outerRadius={70}
                                  paddingAngle={5}
                                  dataKey="value"
                                  onMouseEnter={onEqPieEnter}
                                  {...{ activeIndex: activeEqIndex, activeShape: renderActiveShape } as any}
                              >
                                  {equipmentShareData.map((entry, index) => (
                                      <Cell key={`cell-eq-${index}`} fill={entry.color} strokeWidth={0} />
                                  ))}
                              </Pie>
                          </PieChart>
                      </ResponsiveContainer>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                      {equipmentShareData.map((item, idx) => (
                          <div 
                            key={idx} 
                            className={`flex items-center justify-between text-xs p-1.5 rounded-lg cursor-pointer transition-colors ${activeEqIndex === idx ? 'bg-slate-100 dark:bg-white/5' : ''}`}
                            onMouseEnter={() => setActiveEqIndex(idx)}
                          >
                              <div className="flex items-center gap-2">
                                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                                  <span className="text-slate-600 dark:text-slate-300">{item.name}</span>
                              </div>
                              <span className="font-bold text-slate-900 dark:text-white">{item.value}%</span>
                          </div>
                      ))}
                  </div>
              </div>
          </div>
      </div>

      {/* NEW: Multi-Variable Analysis Chart */}
      <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-white/5 shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
           <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{t('multiVarAnalysis')}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">{t('correlationView')}</p>
           </div>
        </div>
        <div className="h-[350px] w-full">
           <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={historicalData}>
                 <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.1} vertical={false} />
                 <XAxis 
                    dataKey="name" 
                    stroke="#64748b" 
                    tick={{fill: '#64748b', fontSize: 12}} 
                    tickLine={false} 
                    axisLine={false} 
                 />
                 <YAxis 
                    yAxisId="left" 
                    stroke="#2B66FF" 
                    tick={{fill: '#2B66FF', fontSize: 12}} 
                    tickLine={false} 
                    axisLine={false} 
                    label={{ value: 'Flow (m³/h)', angle: -90, position: 'insideLeft', fill: '#2B66FF', opacity: 0.5 }}
                 />
                 <YAxis 
                    yAxisId="right" 
                    orientation="right" 
                    stroke="#f97316" 
                    tick={{fill: '#f97316', fontSize: 12}} 
                    tickLine={false} 
                    axisLine={false} 
                    label={{ value: 'Pressure (bar)', angle: 90, position: 'insideRight', fill: '#f97316', opacity: 0.5 }}
                 />
                 <Tooltip 
                    contentStyle={{ backgroundColor: '#0f1524', borderColor: '#334155', color: '#fff', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                 />
                 <Legend />
                 <Area 
                    yAxisId="left" 
                    type="monotone" 
                    dataKey="flow" 
                    name={t('instantFlow')} 
                    fill="#2B66FF" 
                    fillOpacity={0.1} 
                    stroke="#2B66FF" 
                    strokeWidth={2}
                 />
                 <Line 
                    yAxisId="right" 
                    type="monotone" 
                    dataKey="pressure" 
                    name={t('pressure')} 
                    stroke="#f59e0b" 
                    strokeWidth={2} 
                    dot={false}
                 />
                 <Line 
                    yAxisId="right" 
                    type="monotone" 
                    dataKey="temp" 
                    name={t('temperature')} 
                    stroke="#ef4444" 
                    strokeWidth={2} 
                    strokeDasharray="5 5"
                    dot={false}
                 />
              </ComposedChart>
           </ResponsiveContainer>
        </div>
      </div>

      {/* Equipment Detail Table & Dynamic Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-white/5 shadow-sm flex flex-col">
              <div className="p-5 border-b border-slate-100 dark:border-white/5 flex justify-between items-center">
                  <h3 className="font-bold text-slate-900 dark:text-white">{t('equipmentDetail')}</h3>
                  <div className="flex gap-2">
                      <input 
                        className="bg-slate-50 dark:bg-surface-darker border border-slate-200 dark:border-white/10 rounded-lg px-3 py-1.5 text-xs text-slate-900 dark:text-white placeholder-slate-500" 
                        placeholder={t('filterEq')} 
                        type="text"
                      />
                  </div>
              </div>
              <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                      <thead className="text-xs text-slate-500 bg-slate-50 dark:bg-surface-darker uppercase font-bold">
                          <tr>
                              <th className="px-6 py-3">Equipment Name</th>
                              <th className="px-6 py-3">{t('status')}</th>
                              <th className="px-6 py-3 text-right">{t('instantFlow')}</th>
                              <th className="px-6 py-3 text-right">{t('pressure')}</th>
                              <th className="px-6 py-3 text-right">{t('efficiency')}</th>
                          </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                          {equipmentData.map((eq, i) => (
                              <tr key={i} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                                  <td className="px-6 py-4 font-medium text-slate-900 dark:text-white flex items-center gap-3">
                                      <div className={`p-1.5 rounded bg-${eq.color}-100 dark:bg-${eq.color}-900/30 text-${eq.color}-600 dark:text-${eq.color}-400`}>
                                          <span className="material-symbols-outlined text-[18px]">{eq.type}</span>
                                      </div>
                                      {eq.name}
                                  </td>
                                  <td className="px-6 py-4">
                                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                          eq.status === 'Active' 
                                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400' 
                                          : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-400'
                                      }`}>
                                          <span className={`w-1.5 h-1.5 rounded-full ${eq.status === 'Active' ? 'bg-emerald-500' : 'bg-slate-400'}`}></span> 
                                          {eq.status}
                                      </span>
                                  </td>
                                  <td className="px-6 py-4 text-right font-mono text-slate-600 dark:text-slate-300">
                                      {eq.name === 'Furnace A' && leakMode ? <span className="text-red-500 font-bold animate-pulse">198.5 m³/h</span> : eq.flow}
                                  </td>
                                  <td className="px-6 py-4 text-right text-slate-600 dark:text-slate-300">{eq.pressure}</td>
                                  <td className="px-6 py-4 text-right">
                                      <div className="flex items-center justify-end gap-2">
                                          {eq.eff > 0 ? (
                                              <>
                                                  <span className={`text-xs font-bold ${eq.eff > 90 ? 'text-emerald-500' : 'text-yellow-500'}`}>{eq.eff}%</span>
                                                  <div className="w-16 bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full">
                                                      <div 
                                                        className={`h-full rounded-full ${eq.eff > 90 ? 'bg-emerald-500' : 'bg-yellow-500'}`} 
                                                        style={{ width: `${eq.eff}%` }}
                                                      ></div>
                                                  </div>
                                              </>
                                          ) : (
                                              <span className="text-xs text-slate-400">-</span>
                                          )}
                                      </div>
                                  </td>
                              </tr>
                          ))}
                      </tbody>
                  </table>
              </div>
        </div>

        {/* Dynamic Alerts Panel */}
        <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-white/5 shadow-sm p-5 flex flex-col">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-slate-900 dark:text-white">{t('recentAlerts')}</h3>
                {leakMode && <span className="text-xs font-bold text-red-500 animate-pulse">3 ACTIVE</span>}
            </div>
            <div className="flex flex-col gap-3 flex-1 overflow-y-auto max-h-[300px] pr-1 custom-scrollbar">
                {leakMode ? (
                    <>
                        <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 flex gap-3 animate-slide-in-right">
                            <div className="mt-1"><span className="material-symbols-outlined text-red-500 text-sm">water_loss</span></div>
                            <div>
                                <p className="text-xs font-bold text-slate-800 dark:text-white">High Flow Detected</p>
                                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Flow rate exceeds safety threshold by 25%.</p>
                            </div>
                        </div>
                        <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 flex gap-3 animate-slide-in-right delay-100">
                            <div className="mt-1"><span className="material-symbols-outlined text-red-500 text-sm">gas_meter</span></div>
                            <div>
                                <p className="text-xs font-bold text-slate-800 dark:text-white">Pressure Drop</p>
                                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Sudden pressure loss detected in Main Line.</p>
                            </div>
                        </div>
                        <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 flex gap-3 animate-slide-in-right delay-200">
                            <div className="mt-1"><span className="material-symbols-outlined text-blue-500 text-sm">thermostat</span></div>
                            <div>
                                <p className="text-xs font-bold text-slate-800 dark:text-white">Temperature Drop</p>
                                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Adiabatic cooling effect detected near valve 4.</p>
                            </div>
                        </div>
                    </>
                ) : (
                    <>
                        <div className="p-3 rounded-lg bg-slate-50 dark:bg-surface-darker/50 border border-slate-100 dark:border-white/5 flex gap-3">
                            <div className="mt-1"><span className="material-symbols-outlined text-emerald-500 text-sm">check_circle</span></div>
                            <div>
                                <p className="text-xs font-bold text-slate-800 dark:text-white">System Nominal</p>
                                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">All parameters within normal operating range.</p>
                            </div>
                        </div>
                    </>
                )}
            </div>
            {/* System Health Bar */}
            <div className="mt-auto pt-4 border-t border-slate-100 dark:border-white/5">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-medium text-slate-500">{t('systemHealth')}</span>
                    <span className={`text-xs font-bold ${leakMode ? 'text-red-500' : 'text-emerald-500'}`}>{leakMode ? t('critical') : '98%'}</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                    <div className={`h-full w-[98%] rounded-full transition-colors ${leakMode ? 'bg-red-500' : 'bg-emerald-500'}`}></div>
                </div>
            </div>
        </div>
      </div>
      
      {/* Styles for printing */}
      <style>{`
        @media print {
            body * {
                visibility: hidden;
            }
            .print\\:hidden {
                display: none !important;
            }
            .print\\:p-0 {
                padding: 0 !important;
            }
            #root, #root * {
                visibility: visible;
            }
            #root {
                position: absolute;
                left: 0;
                top: 0;
                width: 100%;
            }
            /* Hide Sidebar and Header for cleaner print */
            aside, header {
                display: none !important;
            }
            /* Adjust main content for print */
            main {
                margin: 0 !important;
                padding: 20px !important;
                overflow: visible !important;
            }
            .max-w-\\[1600px\\] {
                max-width: none !important;
            }
        }
      `}</style>
    </div>
  );
};

export default GasView;