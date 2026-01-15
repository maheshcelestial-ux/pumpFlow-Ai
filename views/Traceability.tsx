import React, { useState } from 'react';
import { mockPumps } from '../services/mockData';
import { PumpIdentity, PumpStatus } from '../types';
import { Search, QrCode, Database, FileCheck } from 'lucide-react';

const Traceability: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPump, setSelectedPump] = useState<PumpIdentity | null>(null);

  const handleSearch = () => {
    const found = mockPumps.find(p => p.uid.includes(searchTerm.toUpperCase()));
    setSelectedPump(found || null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Search Header */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-white tracking-tight">Digital Birth Certificate</h2>
        <p className="text-industrial-400">Enter Laser UID to retrieve full manufacturing genealogy.</p>
        
        <div className="flex max-w-lg mx-auto bg-industrial-800 rounded-lg p-1 border border-industrial-600 focus-within:border-brand-blue transition-colors">
            <input 
                type="text" 
                placeholder="Ex: PUMP-2024-X991"
                className="flex-1 bg-transparent px-4 py-2 text-white outline-none placeholder-industrial-600 font-mono uppercase"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button 
                onClick={handleSearch}
                className="bg-brand-blue hover:bg-brand-blue/90 text-white px-6 py-2 rounded-md font-medium transition-colors"
            >
                <Search size={18} />
            </button>
        </div>
      </div>

      {/* Result Card */}
      {selectedPump && (
        <div className="bg-industrial-800 border border-industrial-700 rounded-xl overflow-hidden shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header with Status */}
            <div className={`p-6 border-b border-industrial-700 flex justify-between items-start ${
                selectedPump.status === PumpStatus.OK ? 'bg-green-500/10' : 
                selectedPump.status === PumpStatus.CRITICAL ? 'bg-red-500/10' : 'bg-yellow-500/10'
            }`}>
                <div>
                    <h3 className="text-2xl font-bold text-white font-mono">{selectedPump.uid}</h3>
                    <p className="text-industrial-400">{selectedPump.model}</p>
                </div>
                <div className={`px-4 py-1 rounded-full text-xs font-bold border ${
                    selectedPump.status === PumpStatus.OK ? 'border-green-500 text-green-500' : 
                    selectedPump.status === PumpStatus.CRITICAL ? 'border-red-500 text-red-500' : 'border-yellow-500 text-yellow-500'
                }`}>
                    {selectedPump.status}
                </div>
            </div>

            <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* QR / ID Section */}
                <div className="space-y-6">
                    <div className="bg-white p-4 w-32 h-32 rounded-lg mx-auto md:mx-0">
                        {/* Mock QR Code */}
                        <div className="w-full h-full bg-black flex items-center justify-center text-white text-[8px] text-center p-1">
                           [DATA MATRIX] <br/> {selectedPump.uid}
                        </div>
                    </div>
                    <div className="space-y-2">
                        <div className="flex justify-between border-b border-industrial-700 py-2">
                            <span className="text-industrial-500 text-sm">Mfg Date</span>
                            <span className="text-industrial-200 font-mono">{selectedPump.manufacturingDate}</span>
                        </div>
                        <div className="flex justify-between border-b border-industrial-700 py-2">
                            <span className="text-industrial-500 text-sm">Warranty</span>
                            <span className="text-green-400 font-mono">ACTIVE</span>
                        </div>
                    </div>
                </div>

                {/* Genealogy Tree */}
                <div className="relative border-l-2 border-industrial-700 pl-8 space-y-8">
                    <div className="relative">
                        <div className="absolute -left-[39px] top-1 w-5 h-5 bg-industrial-800 border-2 border-brand-cyan rounded-full"></div>
                        <h4 className="text-brand-cyan font-semibold flex items-center gap-2">
                            <Database size={16} /> Casting Batch
                        </h4>
                        <p className="text-white font-mono text-lg mt-1">{selectedPump.castingBatchId}</p>
                        <p className="text-xs text-industrial-500">Passed Material Analysis (Spectroscopy)</p>
                    </div>

                    <div className="relative">
                        <div className="absolute -left-[39px] top-1 w-5 h-5 bg-industrial-800 border-2 border-brand-blue rounded-full"></div>
                        <h4 className="text-brand-blue font-semibold flex items-center gap-2">
                            <QrCode size={16} /> Impeller Balance
                        </h4>
                        <p className="text-white font-mono text-lg mt-1">{selectedPump.impellerBalanceId}</p>
                        <p className="text-xs text-industrial-500">Residual Imbalance: 0.4g @ 120deg</p>
                    </div>

                    <div className="relative">
                        <div className="absolute -left-[39px] top-1 w-5 h-5 bg-industrial-800 border-2 border-brand-teal rounded-full"></div>
                        <h4 className="text-brand-teal font-semibold flex items-center gap-2">
                            <FileCheck size={16} /> Hydrostatic Test
                        </h4>
                        <p className="text-white font-mono text-lg mt-1">{selectedPump.hydroTestId}</p>
                        <p className="text-xs text-industrial-500">Pressure sustained: 150 PSI (10 mins)</p>
                    </div>
                </div>
            </div>
            
            <div className="bg-industrial-900 p-4 border-t border-industrial-700 text-center">
                 <button className="text-brand-blue hover:text-white text-sm font-medium transition-colors">
                    Export Full Certificate (PDF)
                 </button>
            </div>
        </div>
      )}
    </div>
  );
};

export default Traceability;
