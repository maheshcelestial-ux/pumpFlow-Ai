import React, { useState } from 'react';
import { StationID } from '../types';
import { generateHydroCurve, generateFFTData } from '../services/mockData';
import { analyzePumpHealth } from '../services/geminiService';
import { Bot, Cpu, FileWarning, Loader2, Play } from 'lucide-react';

const Advisor: React.FC = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  
  // Simulation Data to send to AI
  const sampleData = {
      pump_uid: "PUMP-2024-X992",
      station: "HYDRO_TEST_BED_04",
      sensor_snapshot: {
          vibration_fft_peaks: [
              { hz: 50, amplitude: 5.1 }, // 1x RPM
              { hz: 182, amplitude: 6.8 }, // Outer race bearing frequency (BPFO)
              { hz: 364, amplitude: 3.2 }  // 2x BPFO
          ],
          pressure_curve_deviation: "-5%",
          temp_bearing_drive_end: "82C"
      }
  };

  const handleRunAnalysis = async () => {
    setAnalyzing(true);
    setAnalysisResult(null);
    
    // Call the Gemini Service
    const result = await analyzePumpHealth({
        pumpUid: sampleData.pump_uid,
        stationId: StationID.HYDRO_TEST,
        sensorData: sampleData.sensor_snapshot
    });

    setAnalysisResult(result);
    setAnalyzing(false);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
        {/* Input Context Column */}
        <div className="flex flex-col gap-6">
            <div className="bg-gradient-to-br from-indigo-900/50 to-purple-900/50 border border-indigo-500/30 p-6 rounded-xl">
                <div className="flex items-center gap-3 mb-4">
                    <Bot className="text-indigo-400 w-8 h-8" />
                    <h2 className="text-2xl font-bold text-white">Maintenance Advisor</h2>
                </div>
                <p className="text-indigo-200 mb-6">
                    Uses Generative AI to interpret complex sensor data, vibration spectrums, and pressure curves to suggest specific maintenance actions.
                </p>
                
                <button 
                    onClick={handleRunAnalysis}
                    disabled={analyzing}
                    className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-900/50"
                >
                    {analyzing ? <Loader2 className="animate-spin" /> : <Play size={20} fill="currentColor" />}
                    {analyzing ? 'Analyzing Telemetry...' : 'Analyze Current Pump Data'}
                </button>
            </div>

            <div className="bg-industrial-800 border border-industrial-700 rounded-xl p-6 flex-1 overflow-auto">
                <h3 className="text-sm font-bold text-industrial-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Cpu size={16} /> Incoming Data Payload
                </h3>
                <pre className="font-mono text-xs text-green-400 bg-industrial-950 p-4 rounded-lg border border-industrial-800 overflow-auto">
                    {JSON.stringify(sampleData, null, 2)}
                </pre>
            </div>
        </div>

        {/* Output Column */}
        <div className="bg-industrial-800 border border-industrial-700 rounded-xl p-8 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 p-32 bg-indigo-500/5 blur-[100px] rounded-full pointer-events-none"></div>
            
            <h3 className="text-lg font-medium text-white mb-6 border-b border-industrial-700 pb-2">Analysis Results</h3>

            {analyzing ? (
                <div className="flex-1 flex flex-col items-center justify-center text-industrial-500 space-y-4">
                    <Loader2 className="w-12 h-12 animate-spin text-indigo-500" />
                    <p className="animate-pulse">Consulting Knowledge Base...</p>
                </div>
            ) : analysisResult ? (
                <div className="space-y-4 animate-in fade-in zoom-in-95 duration-300">
                     <div className="prose prose-invert max-w-none">
                         <div className="whitespace-pre-wrap text-industrial-100 font-light leading-relaxed">
                            {analysisResult}
                         </div>
                     </div>
                     
                     {/* Recommendation Action Card */}
                     <div className="mt-8 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg flex gap-4 items-start">
                        <FileWarning className="text-yellow-500 shrink-0 mt-1" />
                        <div>
                            <h4 className="text-yellow-500 font-bold text-sm uppercase">Suggested Work Order</h4>
                            <p className="text-yellow-100/80 text-sm mt-1">
                                Flag Pump {sampleData.pump_uid} for rework. Schedule bearing replacement (Inboard). Re-run hydrostatic test after repair.
                            </p>
                            <button className="mt-3 text-xs bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-300 px-3 py-1.5 rounded transition-colors border border-yellow-500/30">
                                Create Ticket #9921
                            </button>
                        </div>
                     </div>
                </div>
            ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-industrial-600">
                    <Bot className="w-16 h-16 opacity-20 mb-4" />
                    <p>Ready to analyze.</p>
                </div>
            )}
        </div>
    </div>
  );
};

export default Advisor;
