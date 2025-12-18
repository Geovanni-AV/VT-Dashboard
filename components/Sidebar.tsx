import React from 'react';
import { View, Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  lang: Language;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView, lang, isOpen, setIsOpen }) => {
  const t = (key: string) => TRANSLATIONS[key][lang];

  const NavItem = ({ view, icon, label }: { view: View; icon: string; label: string }) => (
    <button
      onClick={() => {
        setCurrentView(view);
        if (window.innerWidth < 1024) setIsOpen(false);
      }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
        currentView === view
          ? 'bg-primary/10 text-primary border border-primary/20'
          : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'
      }`}
    >
      <span className={`material-symbols-outlined text-[22px] ${currentView === view ? 'fill-current' : ''}`}>{icon}</span>
      <span className="font-medium text-sm">{label}</span>
    </button>
  );

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 z-30 lg:hidden transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsOpen(false)}
      />
      
      {/* Sidebar Content */}
      <aside className={`fixed top-0 left-0 h-full w-72 bg-surface-light dark:bg-surface-darker border-r border-slate-200 dark:border-white/5 flex flex-col z-40 transition-transform duration-300 lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6">
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center size-10 rounded-xl bg-primary/10 overflow-hidden border border-primary/20">
              <span className="material-symbols-outlined text-primary text-2xl">all_inclusive</span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-slate-900 dark:text-white text-base font-bold leading-none tracking-tight">VERSE Tech</h1>
              <p className="text-slate-500 dark:text-slate-500 text-xs font-medium mt-1">Global Dashboard</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-2 space-y-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-4 py-2">{t('monitoring')}</div>
          <NavItem view="overview" icon="dashboard" label={t('overview')} />
          <NavItem view="energy" icon="bolt" label={t('energy')} />
          <NavItem view="water" icon="water_drop" label={t('water')} />
          <NavItem view="gas" icon="propane" label={t('gas')} />
          <NavItem view="ai" icon="smart_toy" label={t('ai')} />

          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-4 py-2 mt-6">{t('management')}</div>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white transition-all duration-200">
            <span className="material-symbols-outlined text-[22px]">factory</span>
            <span className="font-medium text-sm">{t('facilities')}</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white transition-all duration-200">
            <span className="material-symbols-outlined text-[22px]">analytics</span>
            <span className="font-medium text-sm">{t('reports')}</span>
          </button>
        </div>

        <div className="p-4 border-t border-slate-200 dark:border-white/5">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white transition-all duration-200">
            <span className="material-symbols-outlined text-[22px]">settings</span>
            <span className="font-medium text-sm">{t('settings')}</span>
          </button>
          
          <div className="flex items-center gap-3 px-4 py-3 mt-2 rounded-xl bg-slate-50 dark:bg-white/5">
            <div className="size-8 rounded-full bg-gradient-to-tr from-primary to-purple-500 flex items-center justify-center text-white font-bold text-xs">
              AM
            </div>
            <div className="flex flex-col overflow-hidden">
              <p className="text-sm font-medium text-slate-900 dark:text-white truncate">Alex Morgan</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">Facility Manager</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;