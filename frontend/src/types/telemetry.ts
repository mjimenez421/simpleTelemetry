// two types for creation and fetch of telemetry entries

export interface TelemetryEntry {
  id: string;
  satelliteId: string;
  timestamp: string;
  altitude: number;
  velocity: number;
  status: string;
}

export interface TelemetryCreate {
  satelliteId: string;
  timestamp: string;
  altitude: number;
  velocity: number;
  status: string;
}