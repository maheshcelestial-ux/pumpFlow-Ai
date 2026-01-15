import { StationID, StationData, PumpIdentity, PumpStatus, HydroCurvePoint, FFTPoint } from '../types';

// Helper to random number
const randomRange = (min: number, max: number) => Math.random() * (max - min) + min;

export const generateStations = (): StationData[] => [
  {
    id: StationID.CASTING_SPM,
    name: 'Casting & Machining (SPM)',
    status: 'Running',
    oee: { availability: 92, performance: 88, quality: 98, overall: 79 },
    metrics: {
      'spindle_load': { timestamp: new Date().toISOString(), value: 65, unit: '%' },
      'tool_vibration': { timestamp: new Date().toISOString(), value: 2.1, unit: 'mm/s', threshold: { min: 0, max: 4.5 } },
    },
    alerts: []
  },
  {
    id: StationID.IMPELLER_BALANCE,
    name: 'Impeller Balancing',
    status: 'Running',
    oee: { availability: 95, performance: 91, quality: 96, overall: 83 },
    metrics: {
      'imbalance_mass': { timestamp: new Date().toISOString(), value: 0.4, unit: 'g' },
    },
    alerts: []
  },
  {
    id: StationID.LASER_MARKING,
    name: 'Laser Marking (Traceability)',
    status: 'Maintenance',
    oee: { availability: 78, performance: 95, quality: 99, overall: 73 },
    metrics: {
      'laser_power': { timestamp: new Date().toISOString(), value: 42.5, unit: 'W', threshold: { min: 40, max: 50 } },
      'source_temp': { timestamp: new Date().toISOString(), value: 38, unit: '°C' },
    },
    alerts: ['Laser Source Power Drift Detected']
  },
  {
    id: StationID.HYDRO_TEST,
    name: 'Hydrostatic & Performance Test',
    status: 'Running',
    oee: { availability: 88, performance: 85, quality: 94, overall: 70 },
    metrics: {
      'discharge_pressure': { timestamp: new Date().toISOString(), value: 120, unit: 'PSI' },
      'vibration_rms': { timestamp: new Date().toISOString(), value: 3.2, unit: 'mm/s', threshold: { min: 0, max: 3.0 } }, // Slightly high
    },
    alerts: ['Vibration Warning: Bearing Frequency']
  },
  {
    id: StationID.FINAL_PACKAGING,
    name: 'Final Assembly & Packaging',
    status: 'Idle',
    oee: { availability: 98, performance: 99, quality: 100, overall: 97 },
    metrics: {
      'throughput': { timestamp: new Date().toISOString(), value: 45, unit: 'units/hr' },
    },
    alerts: []
  },
];

export const mockPumps: PumpIdentity[] = [
  {
    uid: 'PUMP-2024-X991',
    model: 'Titan-Flow 500',
    manufacturingDate: '2024-05-20',
    status: PumpStatus.OK,
    castingBatchId: 'BATCH-C-102',
    impellerBalanceId: 'BAL-991',
    hydroTestId: 'TEST-A-554'
  },
  {
    uid: 'PUMP-2024-X992',
    model: 'Titan-Flow 500',
    manufacturingDate: '2024-05-20',
    status: PumpStatus.WARNING,
    castingBatchId: 'BATCH-C-102',
    impellerBalanceId: 'BAL-992',
    hydroTestId: 'TEST-A-555'
  },
  {
    uid: 'PUMP-2024-X993',
    model: 'Eco-Stream 200',
    manufacturingDate: '2024-05-21',
    status: PumpStatus.CRITICAL,
    castingBatchId: 'BATCH-C-103',
    impellerBalanceId: 'BAL-993',
    hydroTestId: 'TEST-A-556'
  },
];

// Generate a typical centrifugal pump curve (Head vs Flow)
// and a failing curve (Cavitation / Wear)
export const generateHydroCurve = (isFailing: boolean): HydroCurvePoint[] => {
  const points: HydroCurvePoint[] = [];
  for (let flow = 0; flow <= 100; flow += 10) {
    let head = 150 - (0.01 * flow * flow); // Basic quadratic curve
    let efficiency = -0.04 * (flow - 60) * (flow - 60) + 85; // Parabola peaking at 60

    if (isFailing) {
      // Cavitation often causes a sharp drop off at higher flows
      if (flow > 60) {
        head *= 0.85; 
        efficiency *= 0.7;
      }
      // General wear reduces head across the board
      head -= 5;
    }

    points.push({
      flow,
      head: Math.max(0, parseFloat(head.toFixed(1))),
      efficiency: Math.max(0, parseFloat(efficiency.toFixed(1)))
    });
  }
  return points;
};

// Generate FFT data
// Good pump: Low amplitudes, mostly 1x RPM
// Bad pump (Bearing): High amplitudes at non-integer harmonics or high frequency
export const generateFFTData = (type: 'healthy' | 'bearing_fault' | 'cavitation'): FFTPoint[] => {
  const data: FFTPoint[] = [];
  const noiseLevel = 0.5;

  for (let f = 0; f <= 1000; f += 10) {
    let amplitude = Math.random() * noiseLevel;

    // 1x RPM (Running Speed) - say 50Hz (3000 RPM)
    if (f === 50) amplitude += 5.0; 
    // 2x RPM
    if (f === 100) amplitude += 2.0;

    if (type === 'bearing_fault') {
      // Bearing outer race fault often appears at specific non-harmonics, e.g., 185Hz
      if (Math.abs(f - 180) < 15) amplitude += 6.5; 
      if (Math.abs(f - 360) < 15) amplitude += 3.5;
    }

    if (type === 'cavitation') {
      // Raised noise floor at high frequencies
      if (f > 500) amplitude += 2.0 + Math.random();
    }

    data.push({ frequency: f, amplitude: parseFloat(amplitude.toFixed(2)) });
  }
  return data;
};
