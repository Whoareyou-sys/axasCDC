import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Chrome, 
  Search, 
  RotateCw, 
  ArrowLeft, 
  ArrowRight, 
  Home, 
  Plus, 
  X, 
  Shield, 
  Zap, 
  Settings, 
  User,
  Monitor,
  Globe,
  Gauge
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import SpeedTest from '@/src/components/SpeedTest';

interface Tab {
  id: string;
  title: string;
  url: string;
  type: 'home' | 'web' | 'speedtest';
}

export default function App() {
  const [tabs, setTabs] = useState<Tab[]>([
    { id: '1', title: 'Панель управления', url: '', type: 'home' }
  ]);
  const [activeTabId, setActiveTabId] = useState('1');
  const [urlInput, setUrlInput] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const activeTab = tabs.find(t => t.id === activeTabId) || tabs[0];

  const addTab = (type: 'home' | 'web' | 'speedtest' = 'home') => {
    const newId = Math.random().toString(36).substr(2, 9);
    const newTab: Tab = {
      id: newId,
      title: type === 'speedtest' ? 'Отчет Speedtest' : 'Новая вкладка',
      url: '',
      type
    };
    setTabs([...tabs, newTab]);
    setActiveTabId(newId);
    setUrlInput('');
  };

  const removeTab = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (tabs.length === 1) return;
    const newTabs = tabs.filter(t => t.id !== id);
    setTabs(newTabs);
    if (activeTabId === id) {
      setActiveTabId(newTabs[0].id);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;

    let targetUrl = urlInput.trim();
    const isUrl = targetUrl.match(/^(https?:\/\/)?([\w-]+\.)+[\w-]+/);
    
    if (!isUrl) {
      targetUrl = `https://www.google.com/search?q=${encodeURIComponent(targetUrl)}`;
    } else if (!targetUrl.startsWith('http')) {
      targetUrl = `https://${targetUrl}`;
    }

    const updatedTabs = tabs.map(t => 
      t.id === activeTabId 
        ? { ...t, title: targetUrl, url: targetUrl, type: 'web' as const } 
        : t
    );
    setTabs(updatedTabs);
    
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 500);
  };

  return (
    <div className="flex h-screen bg-[#0A0B0D] text-slate-200 overflow-hidden font-sans">
      
      {/* Dynamic Sidebar */}
      <aside className="w-16 bg-[#16181D] border-r border-white/5 flex flex-col items-center py-8 gap-8 flex-shrink-0">
        <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
          <Monitor className="w-5 h-5" />
        </div>
        <div className="w-10 h-10 rounded-xl hover:bg-white/5 flex items-center justify-center text-slate-600 hover:text-slate-300 transition-colors cursor-pointer">
          <Globe className="w-5 h-5" />
        </div>
        <div className="w-10 h-10 rounded-xl hover:bg-white/5 flex items-center justify-center text-slate-600 hover:text-slate-300 transition-colors cursor-pointer">
          <Plus className="w-5 h-5" />
        </div>
        <div className="mt-auto w-10 h-10 rounded-xl hover:bg-white/5 flex items-center justify-center text-slate-600 hover:text-slate-300 transition-colors cursor-pointer">
          <Settings className="w-5 h-5" />
        </div>
      </aside>

      <div className="flex flex-col flex-1 overflow-hidden">
        
        {/* Browser Top Navigation (Chrome) */}
        <header className="h-14 bg-[#16181D] border-b border-white/5 flex items-center px-4 gap-4 flex-shrink-0 z-20">
          <div className="flex items-center gap-1">
            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 text-slate-400 transition-colors"><ArrowLeft className="w-4 h-4" /></button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 text-slate-400 transition-colors"><ArrowRight className="w-4 h-4" /></button>
            <button 
              onClick={() => setIsRefreshing(true)}
              className={cn("w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 text-slate-400 transition-colors", isRefreshing && "animate-spin")}
            >
              <RotateCw className="w-4 h-4" />
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 text-slate-400 transition-colors"><Home className="w-4 h-4" /></button>
          </div>

          <form onSubmit={handleSearch} className="flex-grow max-w-2xl h-9 bg-[#21242B] border border-white/10 rounded-full flex items-center px-4 gap-3 group focus-within:border-emerald-500/50 transition-all">
            <span className="text-emerald-500/60 text-xs italic font-serif select-none">https://</span>
            <input 
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="Поиск или ввод URL..."
              className="bg-transparent border-none outline-none text-sm text-slate-300 flex-grow"
            />
            <span className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold select-none">Защищено</span>
          </form>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => addTab('speedtest')}
              className="flex items-center gap-2 px-4 py-1.5 bg-emerald-500 text-[#0A0B0D] rounded-lg font-bold text-[10px] tracking-widest uppercase hover:bg-emerald-400 transition-colors shadow-[0_0_20px_rgba(16,185,129,0.2)]"
            >
              <Zap className="w-3 h-3" />
              СПИДТЕСТ
            </button>
            <button 
              onClick={() => addTab()}
              className="w-8 h-8 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full flex items-center justify-center text-slate-200 transition-all"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Tab Strip */}
        <div className="h-10 bg-[#16181D] flex items-center px-3 gap-1 border-b border-white/5 flex-shrink-0">
          {tabs.map((tab) => (
            <div
              key={tab.id}
              onClick={() => setActiveTabId(tab.id)}
              className={cn(
                "group relative px-4 h-full flex items-center gap-2 min-w-[160px] max-w-[240px] cursor-pointer transition-all border-r border-white/5",
                activeTabId === tab.id 
                  ? "bg-[#0A0B0D] border-t-2 border-emerald-500 shadow-xl" 
                  : "hover:bg-white/5 text-slate-500"
              )}
            >
              <span className={cn("text-xs truncate", activeTabId === tab.id ? "text-slate-200" : "text-slate-500")}>
                {tab.title}
              </span>
              <button 
                onClick={(e) => removeTab(e, tab.id)}
                className="opacity-0 group-hover:opacity-100 p-1 hover:bg-white/10 rounded-md transition-all ml-auto"
              >
                <X className="w-2.5 h-2.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Main Viewport Content */}
        <main className="flex-1 relative overflow-hidden bg-gradient-to-br from-[#0A0B0D] to-[#121419]">
          <AnimatePresence mode="wait">
            {activeTab.type === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                className="h-full flex flex-col items-center justify-center p-12 text-center"
              >
                <div className="mb-12">
                   <h1 className="text-6xl font-light tracking-tight text-white italic font-serif mb-4 leading-tight">
                     Профессиональный <br />
                     <span className="text-emerald-500">веб-движок</span>
                   </h1>
                   <div className="flex items-center justify-center gap-3">
                      <div className="h-[1px] w-8 bg-white/10" />
                      <p className="text-slate-500 uppercase tracking-[0.3em] text-[10px] font-bold">V 4.0.2 • На базе Speedtest API</p>
                      <div className="h-[1px] w-8 bg-white/10" />
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
                  <MenuCard icon={Search} label="Поиск в сети" sub="Глобальная сеть" onClick={() => addTab('web')} />
                  <MenuCard icon={Gauge} label="Отчет сети" sub="Анализ задержки" highlight onClick={() => addTab('speedtest')} />
                  <MenuCard icon={Shield} label="Защита приватности" sub="Шифрование активно" />
                </div>
              </motion.div>
            )}

            {activeTab.type === 'speedtest' && (
              <motion.div
                key="speedtest"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="h-full overflow-y-auto no-scrollbar py-12 px-6"
              >
                <SpeedTest />
              </motion.div>
            )}

            {activeTab.type === 'web' && (
              <motion.div
                key={activeTab.id}
                className="h-full w-full bg-white flex flex-col items-center justify-center text-slate-900 p-12"
              >
                <div className="max-w-md w-full p-10 bg-slate-50 border border-slate-200 rounded-3xl shadow-2xl space-y-8">
                  <div className="p-5 bg-white shadow-sm border border-slate-100 rounded-3xl w-20 h-20 mx-auto flex items-center justify-center">
                    <Shield className="w-10 h-10 text-emerald-500" />
                  </div>
                  <div className="space-y-3">
                    <h2 className="text-3xl font-black tracking-tight">Доступ ограничен</h2>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      По соображениям безопасности внешние URL-адреса не могут быть отображены внутри основного фрейма движка.
                    </p>
                  </div>
                  <div className="p-4 bg-slate-900 text-emerald-400 font-mono text-[10px] rounded-xl text-left overflow-hidden">
                    <p className="opacity-40 mb-1">REQ_URL:</p>
                    <p className="truncate">{activeTab.url}</p>
                  </div>
                  <button 
                    onClick={() => window.open(activeTab.url, '_blank')}
                    className="w-full py-4 bg-emerald-500 text-[#0A0B0D] font-bold rounded-xl hover:bg-emerald-400 transition-all flex items-center justify-center gap-3 active:scale-95"
                  >
                    Открыть в новом окне
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {isRefreshing && (
            <div className="absolute inset-0 bg-[#0A0B0D]/60 backdrop-blur-md z-50 flex flex-col items-center justify-center">
                <div className="w-12 h-12 border-2 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin mb-4" />
                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Синхронизация движка...</span>
            </div>
          )}
        </main>

        {/* Bottom Status Bar */}
        <footer className="h-7 bg-[#16181D] border-t border-white/5 px-4 flex items-center justify-between text-[10px] text-slate-500 uppercase tracking-widest font-bold">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" /> Локальный узел: 192.168.1.104</span>
            <span className="text-emerald-500/70 italic font-serif normal-case tracking-normal">Подключено через Fiber-Pro™</span>
          </div>
          <div className="flex items-center gap-6">
            <span>Ресурсы: 420.2 MB</span>
            <span className="flex items-center gap-1.5"><Shield className="w-2.5 h-2.5 text-emerald-500" /> SSL: RSA 4096</span>
          </div>
        </footer>
      </div>
    </div>
  );
}

function MenuCard({ icon: Icon, label, sub, highlight, onClick }: { icon: any, label: string, sub: string, highlight?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "group flex flex-col items-center gap-6 p-10 rounded-[2.5rem] transition-all relative overflow-hidden",
        highlight 
          ? "bg-emerald-500/5 border border-emerald-500/10 hover:border-emerald-500/30" 
          : "bg-white/[0.02] border border-white/5 hover:bg-white/5"
      )}
    >
      <div className={cn(
        "p-5 rounded-2xl transition-all group-hover:scale-110 group-hover:-rotate-3",
        highlight ? "bg-emerald-500 text-[#0A0B0D]" : "bg-white/5 text-slate-400 group-hover:text-white"
      )}>
        <Icon className="w-10 h-10" />
      </div>
      <div>
        <h3 className="text-lg font-bold text-white mb-1">{label}</h3>
        <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">{sub}</p>
      </div>
      {highlight && <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 blur-[40px] -translate-y-1/2 translate-x-1/2" />}
    </button>
  );
}
