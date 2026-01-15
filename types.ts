export enum StationID {
  CASTING_SPM = 'ST-01',
  IMPELLER_BALANCE = 'ST-02',
  LASER_MARKING = 'ST-03',
  HYDRO_TEST = 'ST-04',
  FINAL_PACKAGING = 'ST-05',
}

export enum PumpStatus {
  OK = 'OK',
  WARNING = 'WARNING',
  CRITICAL = 'CRITICAL',
  SCRAPPED = 'SCRAPPED',
}

export interface SensorMetric {
  timestamp: string;
  value: number;
  unit: string;
  threshold?: {
    min: number;
    max: number;
  };
}

export interface PumpIdentity {
  uid: string; // The Laser Marked Serial
  model: string;
  manufacturingDate: string;
  status: PumpStatus;
  
  // Data Traceability Links
  castingBatchId: string;
  impellerBalanceId: string;
  hydroTestId: string;
}

export interface StationData {
  id: StationID;
  name: string;
  status: 'Running' | 'Idle' | 'Maintenance' | 'Down';
  oee: {
    availability: number;
    performance: number;
    quality: number;
    overall: number;
  };
  metrics: Record<string, SensorMetric>;
  alerts: string[];
}

// For Hydrostatic Test Visualization
export interface HydroCurvePoint {
  flow: number; // GPM
  head: number; // PSI or Meters
  efficiency: number; // %
}

// For Vibration FFT
export interface FFTPoint {
  frequency: number; // Hz
  amplitude: number; // mm/s
}

// Gemini Analysis Request
export interface MaintenanceRequest {
  pumpUid: string;
  stationId: StationID;
  sensorData: any; // Flexible payload for different stations
}

// Poka Yoke (Error Proofing) Types
export interface PokaYokeEvent {
  id: string;
  timestamp: string;
  stationId: StationID;
  checkType: string; // e.g., "Torque Verification", "Part Presence"
  status: 'PASS' | 'INTERCEPTED';
  actionTaken?: string;
  prediction?: string;
}
