import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface HeaderProps {
  toggleTheme: () => void;
  isDark: boolean;
  lang: Language;
  setLang: (lang: Language) => void;
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleTheme, isDark, lang, setLang, toggleSidebar }) => {
  const t = (key: string) => TRANSLATIONS[key][lang];

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-surface-light/80 dark:bg-surface-darker/80 backdrop-blur-md border-b border-slate-200 dark:border-white/5">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
        
        {/* Search Bar - Hidden on small mobile */}
        <div className="hidden sm:flex items-center relative">
          <span className="absolute left-3 text-slate-400 material-symbols-outlined text-[20px]">search</span>
          <input 
            type="text" 
            placeholder={t('search')}
            className="w-64 bg-slate-100 dark:bg-surface-dark border-none rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary text-slate-900 dark:text-white placeholder-slate-500"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        {/* Language Toggle */}
        <button
          onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
        >
          <span className="material-symbols-outlined text-[18px] text-slate-600 dark:text-slate-300">language</span>
          <span className="text-xs font-bold text-slate-700 dark:text-white uppercase">{lang}</span>
        </button>

        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-lg bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-600 dark:text-yellow-400 transition-colors"
          title="Toggle Theme"
        >
          <span className="material-symbols-outlined text-[20px]">{isDark ? 'light_mode' : 'dark_mode'}</span>
        </button>

        <div className="h-6 w-px bg-slate-200 dark:bg-white/10 mx-1 hidden sm:block"></div>

        <button className="hidden sm:flex items-center justify-center p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500 dark:text-slate-400 relative">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white dark:border-surface-darker"></span>
        </button>
      </div>
    </header>
  );
};

export default Header;