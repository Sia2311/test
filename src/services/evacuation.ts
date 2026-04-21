import { Building, EvacuationRoute, ExitLoad, OccupancySnapshot, Person, Scenario, SimulationMetrics } from '@/types';
import { BuildingGraph } from './pathfinding';

const WALK_SPEED = 1.2; // m/s normal walking speed
const STAIRS_SPEED_FACTOR = 0.6; // slower on stairs
const EXIT_THROUGHPUT_PER_METER = 40; // persons per minute per meter of exit width

export interface EvacuationResult {
  routes: EvacuationRoute[];
  exitLoads: ExitLoad[];
  metrics: SimulationMetrics;
  totalTime: number;
}

export function runEvacuationSimulation(
  building: Building,
  occupancy: OccupancySnapshot[],
  scenario: Scenario
): EvacuationResult {
  const graph = new BuildingGraph(building);
  graph.setDisabledNodes(scenario.disabledNodes);
  graph.setDisabledEdges(scenario.disabledEdges);

  // Collect all persons
  const allPersons: Person[] = [];
  for (const occ of occupancy) {
    allPersons.push(...occ.persons);
  }

  // Already at exit? Skip.
  const exitIds = new Set(building.rooms.filter(r => r.type === 'exit').map(r => r.id));

  // Track exit loads for balancing
  const exitLoadCount = new Map<string, number>();
  const exitCapacity = new Map<string, number>();

  for (const room of building.rooms) {
    if (room.type === 'exit' && !scenario.disabledNodes.includes(room.id)) {
      exitLoadCount.set(room.id, 0);
      // Capacity based on width — find edges leading to this exit
      const exitEdges = building.edges.filter(e => e.to === room.id || e.from === room.id);
      const maxWidth = Math.max(...exitEdges.map(e => e.width), 2);
      exitCapacity.set(room.id, Math.floor(maxWidth * EXIT_THROUGHPUT_PER_METER));
    }
  }

  const routes: EvacuationRoute[] = [];

  // Phase 1: Assign initial routes (shortest path)
  const personsByExit = new Map<string, Person[]>();
  
  for (const person of allPersons) {
    if (exitIds.has(person.currentRoomId) && !scenario.disabledNodes.includes(person.currentRoomId)) {
      // Already at exit
      routes.push({
        personId: person.id,
        fromRoomId: person.currentRoomId,
        path: [person.currentRoomId],
        exitId: person.currentRoomId,
        distance: 0,
        estimatedTime: 0,
      });
      continue;
    }

    const result = graph.findShortestPathToExit(person.currentRoomId);
    if (result) {
      const currentLoad = exitLoadCount.get(result.exitId) || 0;
      exitLoadCount.set(result.exitId, currentLoad + 1);
      
      if (!personsByExit.has(result.exitId)) {
        personsByExit.set(result.exitId, []);
      }
      personsByExit.get(result.exitId)!.push(person);

      const time = calculateTravelTime(result.distance, result.path, building);
      routes.push({
        personId: person.id,
        fromRoomId: person.currentRoomId,
        path: result.path,
        exitId: result.exitId,
        distance: result.distance,
        estimatedTime: time,
      });
    }
  }

  // Phase 2: Rebalance overloaded exits
  rebalanceExits(routes, graph, building, exitLoadCount, exitCapacity);

  // Calculate exit loads
  const exitLoads: ExitLoad[] = [];
  for (const [exitId, count] of exitLoadCount.entries()) {
    const room = building.rooms.find(r => r.id === exitId);
    const capacity = exitCapacity.get(exitId) || 60;
    const loadPercent = Math.round((count / capacity) * 100);
    const clearTime = capacity > 0 ? (count / capacity) * 60 : 0; // seconds

    exitLoads.push({
      exitId,
      exitName: room?.name || exitId,
      personCount: count,
      capacity,
      loadPercent: Math.min(loadPercent, 200),
      estimatedClearTime: Math.round(clearTime),
    });
  }

  // Calculate metrics
  const evacuationTimes = routes.map(r => r.estimatedTime).filter(t => t > 0);
  const totalTime = evacuationTimes.length > 0 ? Math.max(...evacuationTimes) : 0;
  const avgTime = evacuationTimes.length > 0 
    ? evacuationTimes.reduce((a, b) => a + b, 0) / evacuationTimes.length 
    : 0;

  // Find bottlenecks (rooms that appear in many routes)
  const roomUsage = new Map<string, number>();
  for (const route of routes) {
    for (const roomId of route.path) {
      roomUsage.set(roomId, (roomUsage.get(roomId) || 0) + 1);
    }
  }
  const bottlenecks = Array.from(roomUsage.entries())
    .filter(([, count]) => count > allPersons.length * 0.3)
    .map(([id]) => id);

  // Time distribution (histogram)
  const timeDistribution: { time: number; count: number }[] = [];
  const bucketSize = 15; // 15 second buckets
  const maxBucket = Math.ceil(totalTime / bucketSize);
  for (let i = 0; i <= maxBucket; i++) {
    const bucketStart = i * bucketSize;
    const bucketEnd = (i + 1) * bucketSize;
    const count = evacuationTimes.filter(t => t >= bucketStart && t < bucketEnd).length;
    timeDistribution.push({ time: bucketStart, count });
  }

  // Dangerous zones
  const dangerousZones = [
    ...scenario.disabledNodes,
    ...bottlenecks.filter(id => {
      const room = building.rooms.find(r => r.id === id);
      return room && room.type !== 'exit';
    }),
  ];

  const metrics: SimulationMetrics = {
    totalPeople: allPersons.length,
    evacuatedCount: routes.length,
    averageEvacTime: Math.round(avgTime),
    maxEvacTime: Math.round(totalTime),
    bottleneckCount: bottlenecks.length,
    exitLoads,
    dangerousZones,
    timeDistribution,
  };

  return { routes, exitLoads, metrics, totalTime: Math.round(totalTime) };
}

function calculateTravelTime(distance: number, path: string[], building: Building): number {
  let time = 0;
  for (let i = 0; i < path.length - 1; i++) {
    const edge = building.edges.find(
      e => (e.from === path[i] && e.to === path[i + 1]) || (e.from === path[i + 1] && e.to === path[i])
    );
    if (edge) {
      const speed = edge.isStairs ? WALK_SPEED * STAIRS_SPEED_FACTOR : WALK_SPEED;
      time += edge.distance / speed;
    }
  }
  return Math.round(time);
}

function rebalanceExits(
  routes: EvacuationRoute[],
  graph: BuildingGraph,
  building: Building,
  exitLoadCount: Map<string, number>,
  exitCapacity: Map<string, number>
) {
  // Check for overloaded exits and redistribute
  const MAX_ITERATIONS = 3;

  for (let iter = 0; iter < MAX_ITERATIONS; iter++) {
    let anyRebalanced = false;

    for (const [exitId, count] of exitLoadCount.entries()) {
      const capacity = exitCapacity.get(exitId) || 60;
      if (count <= capacity * 1.2) continue; // Allow 20% overload

      // Find routes using this exit, sorted by distance (longest first — those benefit most from rerouting)
      const exitRoutes = routes
        .filter(r => r.exitId === exitId && r.distance > 0)
        .sort((a, b) => b.distance - a.distance);

      const excess = count - capacity;
      let rerouted = 0;

      for (const route of exitRoutes) {
        if (rerouted >= excess) break;

        // Find alternative exits
        const alternatives = graph.getAllPathsToExits(route.fromRoomId)
          .filter(p => p.exitId !== exitId);

        for (const alt of alternatives) {
          const altLoad = exitLoadCount.get(alt.exitId) || 0;
          const altCapacity = exitCapacity.get(alt.exitId) || 60;
          
          // Only reroute if alternative has capacity and distance penalty is < 50%
          if (altLoad < altCapacity && alt.distance < route.distance * 1.5) {
            route.path = alt.path;
            route.exitId = alt.exitId;
            route.distance = alt.distance;
            route.estimatedTime = calculateTravelTime(alt.distance, alt.path, building);

            exitLoadCount.set(exitId, (exitLoadCount.get(exitId) || 1) - 1);
            exitLoadCount.set(alt.exitId, altLoad + 1);
            rerouted++;
            anyRebalanced = true;
            break;
          }
        }
      }
    }

    if (!anyRebalanced) break;
  }
}
