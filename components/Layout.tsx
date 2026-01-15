import React, { ReactNode } from 'react';
import { Activity, LayoutDashboard, Search, Settings, Cpu, FileText } from 'lucide-react';
import PokaYokeMonitor from './PokaYokeMonitor';

interface LayoutProps {
  children: ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange }) => {
  const navItems = [
    { id: 'dashboard', label: 'Plant Overview', icon: <LayoutDashboard size={20} /> },
    { id: 'stations', label: 'Station Detail', icon: <Activity size={20} /> },
    { id: 'traceability', label: 'Traceability', icon: <Search size={20} /> },
    { id: 'advisor', label: 'AI Advisor', icon: <Cpu size={20} /> },
    { id: 'system', label: 'System Arch', icon: <FileText size={20} /> },
  ];

  return (
    <div className="flex h-screen bg-industrial-900 text-industrial-100 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 bg-industrial-800 border-r border-industrial-700 flex flex-col">
        <div className="p-6 border-b border-industrial-700 flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-brand-cyan to-brand-blue rounded-lg flex items-center justify-center font-bold text-white">
            P
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white">PumpFlow AI</h1>
            <p className="text-xs text-brand-cyan font-mono">v2.4.0-ENT</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                activeTab === item.id
                  ? 'bg-brand-blue/10 text-brand-cyan border-l-2 border-brand-cyan'
                  : 'text-industrial-400 hover:bg-industrial-700/50 hover:text-white'
              }`}
            >
              {item.icon}
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-industrial-700">
          <button className="flex items-center space-x-3 text-industrial-400 hover:text-white px-4 py-2 w-full transition-colors">
            <Settings size={20} />
            <span className="text-sm">Settings</span>
          </button>
          <div className="mt-4 px-4">
             <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-xs text-industrial-500 font-mono">Cloud: Connected</span>
             </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
         <header className="h-16 bg-industrial-800/50 backdrop-blur-md border-b border-industrial-700 flex items-center justify-between px-8 z-10">
            <h2 className="text-xl font-semibold text-white capitalize">
              {navItems.find(n => n.id === activeTab)?.label}
            </h2>
            <div className="flex items-center space-x-4">
               <span className="text-xs font-mono text-industrial-400">
                 SHIFT A | <span className="text-brand-cyan">{new Date().toLocaleTimeString()}</span>
               </span>
            </div>
         </header>
         <div className="flex-1 overflow-y-auto p-8 relative">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 pointer-events-none"></div>
            {children}
         </div>
         
         {/* Global Poka Yoke Monitor */}
         <PokaYokeMonitor />
      </main>
    </div>
  );
};

export default Layout;
