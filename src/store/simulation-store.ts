'use client';

import { create } from 'zustand';
import { Building, Scenario, OccupancySnapshot, EvacuationRoute, ExitLoad, SimulationMetrics } from '@/types';
import { mockBuilding, mockScenarios, getOccupancyForTime } from '@/mock-data';
import { runEvacuationSimulation, EvacuationResult } from '@/services/evacuation';

interface SimulationStore {
  // Building
  building: Building;
  selectedFloor: number;

  // Time selection
  selectedDay: number;
  selectedTime: string;

  // Scenario
  selectedScenario: Scenario;
  scenarios: Scenario[];

  // Occupancy
  occupancy: OccupancySnapshot[];

  // Simulation results
  isSimulationRun: boolean;
  simulationResult: EvacuationResult | null;
  routes: EvacuationRoute[];
  exitLoads: ExitLoad[];
  metrics: SimulationMetrics | null;

  // Animation
  isAnimating: boolean;
  animationTick: number;

  // Custom disabled nodes/edges
  customDisabledNodes: string[];
  customDisabledEdges: string[];

  // Actions
  setSelectedFloor: (floor: number) => void;
  setSelectedDay: (day: number) => void;
  setSelectedTime: (time: string) => void;
  setSelectedScenario: (scenario: Scenario) => void;
  toggleDisabledNode: (nodeId: string) => void;
  toggleDisabledEdge: (edgeId: string) => void;
  runSimulation: () => void;
  resetSimulation: () => void;
  setAnimating: (val: boolean) => void;
  setAnimationTick: (tick: number) => void;
}

export const useSimulationStore = create<SimulationStore>((set, get) => ({
  building: mockBuilding,
  selectedFloor: 1,

  selectedDay: 1,
  selectedTime: '09:30',

  selectedScenario: mockScenarios[0],
  scenarios: mockScenarios,

  occupancy: getOccupancyForTime(1, '09:30'),

  isSimulationRun: false,
  simulationResult: null,
  routes: [],
  exitLoads: [],
  metrics: null,

  isAnimating: false,
  animationTick: 0,

  customDisabledNodes: [],
  customDisabledEdges: [],

  setSelectedFloor: (floor) => set({ selectedFloor: floor }),

  setSelectedDay: (day) => {
    const time = get().selectedTime;
    set({ selectedDay: day, occupancy: getOccupancyForTime(day, time), isSimulationRun: false, simulationResult: null, routes: [], exitLoads: [], metrics: null });
  },

  setSelectedTime: (time) => {
    const day = get().selectedDay;
    set({ selectedTime: time, occupancy: getOccupancyForTime(day, time), isSimulationRun: false, simulationResult: null, routes: [], exitLoads: [], metrics: null });
  },

  setSelectedScenario: (scenario) => {
    set({ selectedScenario: scenario, isSimulationRun: false, simulationResult: null, routes: [], exitLoads: [], metrics: null });
  },

  toggleDisabledNode: (nodeId) => {
    const current = get().customDisabledNodes;
    const updated = current.includes(nodeId)
      ? current.filter(id => id !== nodeId)
      : [...current, nodeId];
    set({ customDisabledNodes: updated });
  },

  toggleDisabledEdge: (edgeId) => {
    const current = get().customDisabledEdges;
    const updated = current.includes(edgeId)
      ? current.filter(id => id !== edgeId)
      : [...current, edgeId];
    set({ customDisabledEdges: updated });
  },

  runSimulation: () => {
    const { building, occupancy, selectedScenario, customDisabledNodes, customDisabledEdges } = get();

    // Merge scenario disabledNodes/Edges with custom ones
    const mergedScenario: Scenario = {
      ...selectedScenario,
      disabledNodes: [...new Set([...selectedScenario.disabledNodes, ...customDisabledNodes])],
      disabledEdges: [...new Set([...selectedScenario.disabledEdges, ...customDisabledEdges])],
    };

    const result = runEvacuationSimulation(building, occupancy, mergedScenario);

    set({
      isSimulationRun: true,
      simulationResult: result,
      routes: result.routes,
      exitLoads: result.exitLoads,
      metrics: result.metrics,
      animationTick: 0,
      isAnimating: false,
    });
  },

  resetSimulation: () => {
    set({
      isSimulationRun: false,
      simulationResult: null,
      routes: [],
      exitLoads: [],
      metrics: null,
      animationTick: 0,
      isAnimating: false,
      customDisabledNodes: [],
      customDisabledEdges: [],
    });
  },

  setAnimating: (val) => set({ isAnimating: val }),
  setAnimationTick: (tick) => set({ animationTick: tick }),
}));
