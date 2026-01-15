import React, { useState, useEffect, useRef } from 'react';
import { Shield, ShieldAlert, Check, XOctagon, Activity, ChevronRight } from 'lucide-react';
import { StationID, PokaYokeEvent } from '../types';

const PokaYokeMonitor: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [logs, setLogs] = useState<PokaYokeEvent[]>([]);
  const [activeIntervention, setActiveIntervention] = useState<PokaYokeEvent | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Simulation Logic
  useEffect(() => {
    const checks = [
      { station: StationID.CASTING_SPM, type: 'Clamp Pressure Check' },
      { station: StationID.CASTING_SPM, type: 'Tool Orientation' },
      { station: StationID.IMPELLER_BALANCE, type: 'Weight Calibration' },
      { station: StationID.LASER_MARKING, type: 'UID Syntax Validation' },
      { station: StationID.HYDRO_TEST, type: 'Valve Seal Integrity' },
      { station: StationID.FINAL_PACKAGING, type: 'Manual Insert Verification' },
    ];

    const generateLog = () => {
      const isIntercept = Math.random() > 0.95; // 5% chance of error
      const check = checks[Math.floor(Math.random() * checks.length)];
      
      const newEvent: PokaYokeEvent = {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: new Date().toLocaleTimeString(),
        stationId: check.station,
        checkType: check.type,
        status: isIntercept ? 'INTERCEPTED' : 'PASS',
        actionTaken: isIntercept ? 'Auto-Stop Triggered' : undefined,
        prediction: isIntercept ? 'Potential Part Scrap avoided' : undefined
      };

      if (isIntercept) {
        setActiveIntervention(newEvent);
        // Auto-open if critical
        if (!isOpen && Math.random() > 0.5) setIsOpen(true);
      }

      setLogs(prev => {
        const newLogs = [...prev, newEvent];
        if (newLogs.length > 50) newLogs.shift(); // Keep last 50
        return newLogs;
      });
    };

    const interval = setInterval(generateLog, 1500); // Check every 1.5s
    return () => clearInterval(interval);
  }, [isOpen]);

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
      
      {/* The Monitor Panel */}
      <div 
        className={`bg-industrial-900 border border-brand-cyan/30 shadow-2xl rounded-xl overflow-hidden transition-all duration-300 pointer-events-auto mb-4 flex flex-col ${
          isOpen ? 'w-96 h-[500px] opacity-100 translate-y-0' : 'w-96 h-0 opacity-0 translate-y-10'
        }`}
      >
        {/* Header */}
        <div className="bg-industrial-800 p-4 border-b border-industrial-700 flex justify-between items-center">
            <div className="flex items-center gap-2">
                <Shield className="text-brand-cyan w-5 h-5" />
                <h3 className="font-bold text-white tracking-wide text-sm">POKA YOKE MONITOR</h3>
            </div>
            <div className="flex items-center gap-2">
                 <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-[10px] text-green-400 font-mono">LIVE</span>
            </div>
        </div>

        {/* Live Intervention Card (Top Priority) */}
        {activeIntervention && (
            <div className="bg-red-900/20 border-b border-red-500/30 p-4 animate-in fade-in slide-in-from-right">
                <div className="flex items-start gap-3">
                    <XOctagon className="text-red-500 w-6 h-6 shrink-0 animate-pulse" />
                    <div>
                        <h4 className="text-red-400 font-bold text-xs uppercase mb-1">Anomaly Intercepted</h4>
                        <p className="text-white text-sm font-semibold">{activeIntervention.checkType}</p>
                        <p className="text-industrial-400 text-xs mt-1">Stn: {activeIntervention.stationId}</p>
                        
                        <div className="mt-3 bg-red-950/50 p-2 rounded border border-red-900/50">
                            <div className="flex justify-between items-center text-[10px] text-red-300 uppercase font-bold mb-1">
                                <span>AI Prediction</span>
                                <span>Confidence: 99.8%</span>
                            </div>
                            <p className="text-xs text-industrial-200 leading-tight">
                                {activeIntervention.prediction}. System triggered {activeIntervention.actionTaken} to prevent defect.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* Scrolling Log */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-2 space-y-1 bg-black/20">
            {logs.map((log) => (
                <div 
                    key={log.id} 
                    className={`flex items-center justify-between p-2 rounded border text-xs font-mono transition-colors ${
                        log.status === 'INTERCEPTED' 
                        ? 'bg-red-900/10 border-red-500/30 text-red-200' 
                        : 'bg-transparent border-transparent text-industrial-500 hover:bg-white/5'
                    }`}
                >
                    <div className="flex items-center gap-2 overflow-hidden">
                        {log.status === 'PASS' ? <Check size={12} className="text-green-500 shrink-0" /> : <ShieldAlert size={12} className="text-red-500 shrink-0" />}
                        <span className="truncate">{log.checkType}</span>
                    </div>
                    <span className="shrink-0 opacity-50 ml-2">{log.timestamp.split(' ')[0]}</span>
                </div>
            ))}
        </div>

        {/* Footer */}
        <div className="p-2 bg-industrial-800 border-t border-industrial-700 text-center">
            <button className="text-[10px] text-brand-cyan hover:text-white uppercase tracking-widest flex items-center justify-center gap-1 w-full">
                View Full Quality Report <ChevronRight size={10} />
            </button>
        </div>
      </div>

      {/* Floating Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`pointer-events-auto h-14 w-14 rounded-full shadow-[0_0_20px_rgba(0,0,0,0.5)] flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 ${
            activeIntervention ? 'bg-red-600 animate-pulse text-white shadow-[0_0_20px_rgba(220,38,38,0.6)]' : 'bg-brand-cyan text-industrial-900 hover:bg-white'
        }`}
      >
        {activeIntervention ? <ShieldAlert size={28} /> : <Shield size={28} />}
        
        {/* Badge */}
        {!isOpen && activeIntervention && (
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[10px] font-bold text-red-600">
                1
            </span>
        )}
      </button>
    </div>
  );
};

export default PokaYokeMonitor;
