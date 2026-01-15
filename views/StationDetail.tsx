import React, { useState, useEffect } from 'react';
import { StationID, StationData, SensorMetric } from '../types';
import { generateHydroCurve, generateFFTData } from '../services/mockData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

interface StationDetailProps {
  stations: StationData[];
}

const StationDetail: React.FC<StationDetailProps> = ({ stations }) => {
  const [selectedStationId, setSelectedStationId] = useState<StationID>(StationID.HYDRO_TEST);
  const station = stations.find(s => s.id === selectedStationId);

  // Mock real-time data states
  const [hydroData, setHydroData] = useState(generateHydroCurve(true)); // Start with failing for demo
  const [fftData, setFftData] = useState(generateFFTData('bearing_fault')); 

  // Toggle for simulation
  const [isSimulationRunning, setIsSimulationRunning] = useState(true);

  // Function to refresh data simulating real-time updates
  useEffect(() => {
    if(!isSimulationRunning) return;
    
    const interval = setInterval(() => {
      // Simulate slight fluctuations
      if (selectedStationId === StationID.HYDRO_TEST) {
         setHydroData(prev => prev.map(p => ({
            ...p, 
            head: p.head + (Math.random() - 0.5) * 2 // jitter
         })));
         setFftData(generateFFTData('bearing_fault'));
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [selectedStationId, isSimulationRunning]);

  if (!station) return <div>Station not found</div>;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
      {/* Station List / Selector */}
      <div className="col-span-1 bg-industrial-800 border border-industrial-700 rounded-xl p-4 flex flex-col h-full">
        <h3 className="text-lg font-medium text-white mb-4 px-2">Select Station</h3>
        <div className="space-y-2 overflow-y-auto pr-2">
          {stations.map(s => (
            <button
              key={s.id}
              onClick={() => setSelectedStationId(s.id)}
              className={`w-full text-left p-4 rounded-lg border transition-all ${
                selectedStationId === s.id 
                  ? 'bg-brand-blue/20 border-brand-blue text-white' 
                  : 'bg-industrial-900/50 border-industrial-700 text-industrial-400 hover:bg-industrial-700'
              }`}
            >
              <div className="flex justify-between items-center">
                 <span className="font-semibold">{s.name}</span>
                 {s.status === 'Running' ? (
                     <span className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_5px_#22c55e]"></span>
                 ) : (
                     <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                 )}
              </div>
              <div className="mt-2 text-xs font-mono text-industrial-500">
                OEE: {s.oee.overall}% | ID: {s.id}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Detail Area */}
      <div className="col-span-1 lg:col-span-2 flex flex-col gap-6">
        
        {/* Metric Header */}
        <div className="grid grid-cols-3 gap-4">
             {Object.entries(station.metrics).map(([key, metric]) => {
                 const m = metric as SensorMetric;
                 return (
                 <div key={key} className="bg-industrial-800 border border-industrial-700 rounded-xl p-4">
                    <span className="text-xs uppercase text-industrial-500 tracking-wider">{key.replace('_', ' ')}</span>
                    <div className="flex items-end gap-2 mt-1">
                        <span className="text-2xl font-mono font-bold text-white">{m.value}</span>
                        <span className="text-sm text-industrial-400 mb-1">{m.unit}</span>
                    </div>
                    {m.threshold && (
                        <div className="w-full bg-industrial-900 h-1.5 mt-2 rounded-full overflow-hidden">
                            <div 
                                className={`h-full ${m.value > m.threshold.max || m.value < m.threshold.min ? 'bg-red-500' : 'bg-green-500'}`} 
                                style={{width: '70%'}} // Static for demo
                            ></div>
                        </div>
                    )}
                 </div>
             )})}
        </div>

        {/* Charts Section - Conditionally rendered based on station to show "Specifics" */}
        <div className="flex-1 bg-industrial-800 border border-industrial-700 rounded-xl p-6 shadow-xl flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-white font-medium flex items-center gap-2">
                   {selectedStationId === StationID.HYDRO_TEST ? 'Real-time Performance Curve' : 'Station Telemetry'}
                   <span className="text-xs bg-brand-blue/20 text-brand-blue px-2 py-0.5 rounded border border-brand-blue/30">LIVE</span>
                </h3>
            </div>
            
            <div className="flex-1 w-full min-h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    {selectedStationId === StationID.HYDRO_TEST ? (
                        <LineChart data={hydroData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                            <XAxis dataKey="flow" label={{ value: 'Flow (GPM)', position: 'insideBottom', offset: -5, fill: '#94a3b8' }} tick={{fill: '#94a3b8'}} />
                            <YAxis label={{ value: 'Head (ft)', angle: -90, position: 'insideLeft', fill: '#94a3b8' }} tick={{fill: '#94a3b8'}} />
                            <Tooltip contentStyle={{backgroundColor: '#1e293b', borderColor: '#475569', color: '#fff'}} />
                            <Line type="monotone" dataKey="head" stroke="#06b6d4" strokeWidth={3} dot={false} activeDot={{ r: 8 }} />
                            {/* Theoretical ideal curve */}
                            <Line type="monotone" dataKey="head" stroke="#334155" strokeWidth={1} strokeDasharray="5 5" dot={false} name="Ideal" />
                        </LineChart>
                    ) : (
                         <div className="flex items-center justify-center h-full text-industrial-500 font-mono">
                            // STANDARD TELEMETRY STREAM ACTIVE //
                         </div>
                    )}
                </ResponsiveContainer>
            </div>
        </div>

        {/* Secondary Chart (FFT for Hydro/Machining) */}
        {(selectedStationId === StationID.HYDRO_TEST || selectedStationId === StationID.CASTING_SPM) && (
             <div className="h-64 bg-industrial-800 border border-industrial-700 rounded-xl p-6 shadow-xl">
                <h3 className="text-white font-medium mb-4">Vibration Analysis (FFT) - Predictive Bed</h3>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={fftData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                        <XAxis dataKey="frequency" label={{ value: 'Hz', position: 'insideBottom', offset: -5, fill: '#94a3b8' }} tick={{fill: '#94a3b8'}} />
                        <YAxis tick={{fill: '#94a3b8'}} />
                        <Tooltip contentStyle={{backgroundColor: '#1e293b', borderColor: '#475569', color: '#fff'}} />
                        <ReferenceLine x={180} stroke="red" strokeDasharray="3 3" label={{ value: 'Bearing Inner Race', fill: 'red', fontSize: 10 }} />
                        <Line type="step" dataKey="amplitude" stroke="#f43f5e" strokeWidth={2} dot={false} />
                    </LineChart>
                </ResponsiveContainer>
             </div>
        )}

      </div>
    </div>
  );
};

export default StationDetail;