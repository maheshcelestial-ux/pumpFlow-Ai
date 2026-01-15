import React from 'react';
import { StationData } from '../types';
import OEEGauge from '../components/OEEGauge';
import { AlertTriangle, CheckCircle, Clock, ShieldAlert } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Legend, CartesianGrid } from 'recharts';

interface DashboardProps {
  stations: StationData[];
}

const Dashboard: React.FC<DashboardProps> = ({ stations }) => {
  // Aggregate OEE
  const avgOEE = Math.round(stations.reduce((acc, s) => acc + s.oee.overall, 0) / stations.length);
  const avgQual = Math.round(stations.reduce((acc, s) => acc + s.oee.quality, 0) / stations.length);
  const avgPerf = Math.round(stations.reduce((acc, s) => acc + s.oee.performance, 0) / stations.length);

  const alerts = stations.filter(s => s.alerts.length > 0);

  // Mock production data for sparkline
  const productionTrend = [
      { time: '08:00', val: 40 }, { time: '09:00', val: 45 }, 
      { time: '10:00', val: 42 }, { time: '11:00', val: 48 }, 
      { time: '12:00', val: 30 }, { time: '13:00', val: 46 }
  ];

  // Mock Poka Yoke Data
  const pokaYokeData = [
    { time: '08:00', casting: 1, balance: 0, laser: 0, hydro: 2, pack: 0 },
    { time: '09:00', casting: 0, balance: 1, laser: 0, hydro: 1, pack: 0 },
    { time: '10:00', casting: 2, balance: 0, laser: 1, hydro: 0, pack: 1 },
    { time: '11:00', casting: 0, balance: 0, laser: 0, hydro: 0, pack: 0 },
    { time: '12:00', casting: 1, balance: 2, laser: 0, hydro: 3, pack: 0 },
    { time: '13:00', casting: 0, balance: 0, laser: 1, hydro: 1, pack: 0 },
  ];

  return (
    <div className="space-y-6">
      {/* KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-industrial-800 border border-industrial-700 rounded-xl p-6 shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <ActivityIcon className="w-24 h-24 text-brand-blue" />
            </div>
            <h3 className="text-industrial-400 text-sm font-medium uppercase mb-4">Plant OEE</h3>
            <div className="flex items-center justify-between">
                <span className="text-4xl font-mono font-bold text-white">{avgOEE}%</span>
                <OEEGauge value={avgOEE} label="" size="sm" />
            </div>
            <p className="text-xs text-green-400 mt-2 flex items-center">
                <span className="mr-1">▲</span> 2.4% vs last shift
            </p>
        </div>

        <div className="bg-industrial-800 border border-industrial-700 rounded-xl p-6 shadow-xl">
             <h3 className="text-industrial-400 text-sm font-medium uppercase mb-4">Throughput (Units)</h3>
             <div className="h-20 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={productionTrend}>
                        <defs>
                            <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
                                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <Tooltip contentStyle={{backgroundColor: '#1e293b', border: 'none'}} />
                        <Area type="monotone" dataKey="val" stroke="#06b6d4" fillOpacity={1} fill="url(#colorVal)" />
                    </AreaChart>
                </ResponsiveContainer>
             </div>
             <div className="flex justify-between items-end mt-2">
                 <span className="text-2xl font-mono font-bold text-white">251</span>
                 <span className="text-xs text-industrial-400">Target: 280</span>
             </div>
        </div>

        <div className="bg-industrial-800 border border-industrial-700 rounded-xl p-6 shadow-xl">
             <h3 className="text-industrial-400 text-sm font-medium uppercase mb-4">Quality First Pass</h3>
             <div className="flex items-center justify-between mt-2">
                 <div className="flex flex-col">
                    <span className="text-4xl font-mono font-bold text-brand-teal">{avgQual}%</span>
                    <span className="text-xs text-industrial-400">Reject Rate: {(100-avgQual).toFixed(1)}%</span>
                 </div>
                 <CheckCircle className="text-brand-teal opacity-50 w-12 h-12" />
             </div>
        </div>
        
        <div className="bg-industrial-800 border border-industrial-700 rounded-xl p-6 shadow-xl">
             <h3 className="text-industrial-400 text-sm font-medium uppercase mb-4">Active Alerts</h3>
             <div className="flex items-center justify-between mt-2">
                 <div className="flex flex-col">
                    <span className={`text-4xl font-mono font-bold ${alerts.length > 0 ? 'text-red-500' : 'text-green-500'}`}>
                        {alerts.length}
                    </span>
                    <span className="text-xs text-industrial-400">Critical Incidents</span>
                 </div>
                 <AlertTriangle className={`${alerts.length > 0 ? 'text-red-500' : 'text-green-500'} opacity-50 w-12 h-12`} />
             </div>
        </div>
      </div>

      {/* Poka Yoke Trends Chart */}
      <div className="bg-industrial-800 border border-industrial-700 rounded-xl p-6 shadow-xl">
          <div className="flex justify-between items-center mb-4">
              <h3 className="text-industrial-400 text-sm font-medium uppercase flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-brand-cyan" />
                  Poka Yoke Interception Trend
              </h3>
              <span className="text-xs text-industrial-500 font-mono">Last 6 Hours</span>
          </div>
          <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={pokaYokeData} margin={{top: 0, right: 0, left: -20, bottom: 0}}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                      <XAxis dataKey="time" tick={{fill: '#64748b', fontSize: 10}} axisLine={false} tickLine={false} />
                      <YAxis tick={{fill: '#64748b', fontSize: 10}} axisLine={false} tickLine={false} allowDecimals={false} />
                      <Tooltip 
                          contentStyle={{backgroundColor: '#0f172a', borderColor: '#334155', color: '#f1f5f9', fontSize: '12px'}}
                          cursor={{fill: '#334155', opacity: 0.3}} 
                      />
                      <Legend iconType="circle" iconSize={8} wrapperStyle={{fontSize: '10px', paddingTop: '10px'}} />
                      <Bar dataKey="casting" name="Casting" stackId="a" fill="#3b82f6" radius={[0,0,0,0]} />
                      <Bar dataKey="balance" name="Balancing" stackId="a" fill="#06b6d4" radius={[0,0,0,0]} />
                      <Bar dataKey="laser" name="Laser" stackId="a" fill="#14b8a6" radius={[0,0,0,0]} />
                      <Bar dataKey="hydro" name="Hydro" stackId="a" fill="#f43f5e" radius={[0,0,0,0]} />
                      <Bar dataKey="pack" name="Pkg" stackId="a" fill="#8b5cf6" radius={[4,4,0,0]} />
                  </BarChart>
              </ResponsiveContainer>
          </div>
      </div>

      {/* Station Grid */}
      <h2 className="text-lg font-semibold text-white mt-8 mb-4">Station Status</h2>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {stations.map(station => (
            <div key={station.id} className={`p-4 rounded-xl border ${station.status === 'Running' ? 'border-industrial-700 bg-industrial-800' : 'border-red-900/50 bg-red-900/10'} transition-all hover:border-industrial-500`}>
                <div className="flex justify-between items-start mb-3">
                    <div className={`w-3 h-3 rounded-full ${station.status === 'Running' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 'bg-red-500 animate-pulse'}`}></div>
                    <span className="text-[10px] font-mono text-industrial-500">{station.id}</span>
                </div>
                <h4 className="text-sm font-medium text-industrial-200 h-10 line-clamp-2">{station.name}</h4>
                
                <div className="mt-4 grid grid-cols-2 gap-2">
                    <div className="bg-industrial-900/50 p-2 rounded">
                        <span className="block text-[10px] text-industrial-500">OEE</span>
                        <span className="text-sm font-mono text-white">{station.oee.overall}%</span>
                    </div>
                    <div className="bg-industrial-900/50 p-2 rounded">
                        <span className="block text-[10px] text-industrial-500">Cycle</span>
                        <span className="text-sm font-mono text-white">{station.oee.performance}%</span>
                    </div>
                </div>

                {station.alerts.length > 0 && (
                    <div className="mt-3 p-2 bg-red-500/10 border border-red-500/20 rounded text-xs text-red-400">
                        {station.alerts[0]}
                    </div>
                )}
            </div>
        ))}
      </div>
    </div>
  );
};

// Simple Icon component wrapper to avoid cluttering main code
const ActivityIcon = ({className}: {className: string}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
)

export default Dashboard;