import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gauge, Download, Upload, Activity, RefreshCw } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import confetti from 'canvas-confetti';

interface TestResult {
  download: number;
  upload: number;
  ping: number;
  timestamp: string;
}

export default function SpeedTest() {
  const [status, setStatus] = useState<'idle' | 'testing-ping' | 'testing-download' | 'testing-upload' | 'completed'>('idle');
  const [downloadSpeed, setDownloadSpeed] = useState(0);
  const [uploadSpeed, setUploadSpeed] = useState(0);
  const [ping, setPing] = useState(0);
  const [history, setHistory] = useState<TestResult[]>([]);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startTest = async () => {
    if (status !== 'idle' && status !== 'completed') return;

    setStatus('testing-ping');
    setDownloadSpeed(0);
    setUploadSpeed(0);
    setPing(0);

    // Phase 1: Ping
    await new Promise(resolve => setTimeout(resolve, 800));
    setPing(Math.floor(Math.random() * 20) + 12);

    // Phase 2: Download
    setStatus('testing-download');
    let currentDownload = 0;
    const targetDownload = Math.random() * 150 + 750; // High speed for "Pro" look
    
    for (let i = 0; i < 30; i++) {
        await new Promise(resolve => setTimeout(resolve, 100));
        currentDownload = Math.min(targetDownload, currentDownload + (Math.random() * 80));
        setDownloadSpeed(Number(currentDownload.toFixed(2)));
    }

    // Phase 3: Upload
    setStatus('testing-upload');
    let currentUpload = 0;
    const targetUpload = Math.random() * 80 + 300;
    
    for (let i = 0; i < 20; i++) {
        await new Promise(resolve => setTimeout(resolve, 100));
        currentUpload = Math.min(targetUpload, currentUpload + (Math.random() * 50));
        setUploadSpeed(Number(currentUpload.toFixed(2)));
    }

    setStatus('completed');
    
    const newResult = {
        download: Number(targetDownload.toFixed(2)),
        upload: Number(targetUpload.toFixed(2)),
        ping: Math.floor(Math.random() * 5) + 10,
        timestamp: new Date().toLocaleTimeString()
    };
    
    setHistory(prev => [newResult, ...prev].slice(0, 5));
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#10b981', '#34d399', '#059669']
    });
  };

  return (
    <div className="flex flex-col gap-10 items-center justify-center p-8 max-w-2xl mx-auto">
      
      {/* Modal-like Network Report Box */}
      <div className="w-full bg-[#1C1F26] border border-white/10 rounded-2xl shadow-[0_40px_100px_rgba(0,0,0,0.6)] overflow-hidden">
        {/* Header */}
        <div className="h-12 px-6 flex items-center justify-between border-b border-white/5 bg-white/5">
          <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase flex items-center gap-2">
             <Activity className="w-3 h-3 text-emerald-500" />
             Отчет сети
          </span>
          <span className={cn(
             "text-[10px] tracking-widest uppercase font-bold transition-all",
             status === 'completed' ? "text-emerald-400" : "text-slate-500"
          )}>
            {status === 'completed' ? 'Соединение стабильно' : 'Выполняется анализ'}
          </span>
        </div>

        {/* Content */}
        <div className="p-10 flex flex-col gap-8">
          <div className="grid grid-cols-2 gap-4">
            <MetricCard 
               label="Скорость загрузки" 
               value={downloadSpeed} 
               unit="MBPS" 
               active={status === 'testing-download'} 
               color="text-white"
               accentColor="bg-emerald-500"
            />
            <MetricCard 
               label="Скорость отдачи" 
               value={uploadSpeed} 
               unit="MBPS" 
               active={status === 'testing-upload'} 
               color="text-white"
               accentColor="bg-blue-500"
            />
          </div>

          <div className="flex justify-between items-center bg-[#242933] px-6 py-4 rounded-xl border border-white/5">
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-500 uppercase tracking-widest mb-1 font-bold">Задержка (Ping)</span>
              <span className="text-xl font-mono text-white tracking-widest">
                {ping ? `${ping} МС` : '--'}
              </span>
            </div>
            <div className="w-px h-8 bg-white/10 mx-4" />
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-slate-500 uppercase tracking-widest mb-1 font-bold">Узел сервера</span>
              <span className="text-xs text-slate-300 font-medium">Frankfurt, DE [PRO-04]</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
               onClick={startTest}
               disabled={status !== 'idle' && status !== 'completed'}
               className={cn(
                 "flex-grow py-4 bg-emerald-500 text-[#0A0B0D] font-bold text-xs uppercase tracking-widest rounded-lg transition-all active:scale-95 disabled:opacity-50",
                 "hover:bg-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.2)]"
               )}
            >
              {status === 'idle' || status === 'completed' ? 'Проверить снова' : 'Запуск диагностики...'}
            </button>
            <button className="px-6 py-4 bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-widest rounded-lg transition-colors border border-white/5">
              Экспорт PDF
            </button>
          </div>
        </div>
      </div>

      {history.length > 0 && (
        <div className="w-full space-y-4">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 text-center">История производительности узлов</h3>
          <div className="grid gap-2">
            {history.map((test, i) => (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                key={test.timestamp + i}
                className="flex items-center justify-between p-4 px-6 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all"
              >
                <span className="text-slate-500 text-[10px] font-mono">{test.timestamp}</span>
                <div className="flex gap-6 text-[11px] font-bold tracking-tight">
                  <span className="text-emerald-400">↓ {test.download} MBPS</span>
                  <span className="text-blue-400">↑ {test.upload} MBPS</span>
                  <span className="text-slate-300 italic font-serif lowercase">задержка: {test.ping}мс</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function MetricCard({ label, value, unit, active, color, accentColor }: { label: string, value: number, unit: string, active: boolean, color: string, accentColor: string }) {
  return (
    <div className={cn(
        "bg-white/5 p-6 rounded-xl border border-white/5 relative overflow-hidden transition-all duration-700",
        active && "bg-white/[0.08] border-white/20"
    )}>
      <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-1 font-bold">{label}</div>
      <div className="flex items-baseline gap-1.5">
        <span className={cn("text-4xl font-light tracking-tighter transition-all", color)}>
          {value || '0.00'}
        </span>
        <span className={cn("text-[10px] font-black tracking-widest", accentColor.replace('bg-', 'text-'))}>{unit}</span>
      </div>
      {active && (
        <motion.div 
            className={cn("absolute bottom-0 left-0 h-0.5", accentColor)} 
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1, repeat: Infinity }}
        />
      )}
    </div>
  );
}

function DigitRoll({ value }: { value: number }) {
    return <span>{value}</span>;
}
