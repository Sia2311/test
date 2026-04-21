export type ScenarioType = 'fire' | 'smoke' | 'blocked_exit' | 'blocked_staircase' | 'earthquake' | 'custom';

export interface Scenario {
  id: string;
  name: string;
  description: string;
  type: ScenarioType;
  disabledNodes: string[];
  disabledEdges: string[];
  affectedFloors: number[];
  severity: 'low' | 'medium' | 'high' | 'critical';
  icon: string;
}

export interface EvacuationRoute {
  personId: string;
  fromRoomId: string;
  path: string[]; // room IDs in order
  exitId: string;
  distance: number; // total meters
  estimatedTime: number; // seconds
}

export interface ExitLoad {
  exitId: string;
  exitName: string;
  personCount: number;
  capacity: number;
  loadPercent: number;
  estimatedClearTime: number; // seconds
}

export interface SimulationState {
  isRunning: boolean;
  currentTick: number; // seconds elapsed
  totalEvacuationTime: number;
  evacuatedCount: number;
  totalPeople: number;
  routes: EvacuationRoute[];
  exitLoads: ExitLoad[];
  peoplePositions: Map<string, string>; // personId -> roomId
  bottlenecks: string[]; // room IDs that are bottlenecks
}

export interface SimulationMetrics {
  totalPeople: number;
  evacuatedCount: number;
  averageEvacTime: number;
  maxEvacTime: number;
  bottleneckCount: number;
  exitLoads: ExitLoad[];
  dangerousZones: string[];
  timeDistribution: { time: number; count: number }[];
}
