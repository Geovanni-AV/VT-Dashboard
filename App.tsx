import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import OverviewView from './views/OverviewView';
import EnergyView from './views/EnergyView';
import WaterView from './views/WaterView';
import GasView from './views/GasView';
import AIInsights from './views/AIInsights';
import { View, Language } from './types';
import { TRANSLATIONS } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('overview');
  const [isDark, setIsDark] = useState(true);
  const [lang, setLang] = useState<Language>('en');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    // Initial Theme Setup
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  const renderView = () => {
    switch (currentView) {
      case 'overview':
        return <OverviewView lang={lang} />;
      case 'energy':
        return <EnergyView lang={lang} />;
      case 'water':
        return <WaterView lang={lang} />;
      case 'gas':
        return <GasView lang={lang} />;
      case 'ai':
        return <AIInsights lang={lang} />;
      default:
        return <OverviewView lang={lang} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark">
      <Sidebar 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
        lang={lang} 
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      <div className="flex-1 flex flex-col h-full lg:ml-72 transition-all duration-300">
        <Header 
          toggleTheme={toggleTheme} 
          isDark={isDark} 
          lang={lang} 
          setLang={setLang}
          toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        />
        
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-6 lg:p-8">
          <div className="max-w-[1600px] mx-auto">
            {renderView()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;