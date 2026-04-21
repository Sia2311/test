import { Building, Edge, Room } from '@/types';

interface GraphNode {
  id: string;
  edges: { to: string; weight: number; edgeId: string; width: number }[];
}

export class BuildingGraph {
  private nodes: Map<string, GraphNode> = new Map();
  private disabledNodes: Set<string> = new Set();
  private disabledEdges: Set<string> = new Set();
  private edgeMap: Map<string, Edge> = new Map();
  private roomMap: Map<string, Room> = new Map();

  constructor(building: Building) {
    // Initialize nodes
    for (const room of building.rooms) {
      this.nodes.set(room.id, { id: room.id, edges: [] });
      this.roomMap.set(room.id, room);
    }

    // Initialize edges (bidirectional)
    for (const edge of building.edges) {
      this.edgeMap.set(edge.id, edge);
      const fromNode = this.nodes.get(edge.from);
      const toNode = this.nodes.get(edge.to);
      if (fromNode && toNode) {
        fromNode.edges.push({ to: edge.to, weight: edge.distance, edgeId: edge.id, width: edge.width });
        toNode.edges.push({ to: edge.from, weight: edge.distance, edgeId: edge.id, width: edge.width });
      }
    }
  }

  setDisabledNodes(nodeIds: string[]) {
    this.disabledNodes = new Set(nodeIds);
  }

  setDisabledEdges(edgeIds: string[]) {
    this.disabledEdges = new Set(edgeIds);
  }

  getRoom(id: string): Room | undefined {
    return this.roomMap.get(id);
  }

  getExitNodes(): string[] {
    return Array.from(this.roomMap.values())
      .filter(r => r.type === 'exit' && !this.disabledNodes.has(r.id))
      .map(r => r.id);
  }

  /**
   * Dijkstra's algorithm to find shortest path from source to any exit.
   * Returns the path as array of room IDs and total distance.
   */
  findShortestPathToExit(sourceId: string): { path: string[]; distance: number; exitId: string } | null {
    if (this.disabledNodes.has(sourceId)) return null;

    const exits = this.getExitNodes();
    if (exits.length === 0) return null;

    const dist = new Map<string, number>();
    const prev = new Map<string, string | null>();
    const visited = new Set<string>();

    // Priority queue (simple implementation)
    const pq: { id: string; dist: number }[] = [];

    dist.set(sourceId, 0);
    prev.set(sourceId, null);
    pq.push({ id: sourceId, dist: 0 });

    while (pq.length > 0) {
      // Get minimum distance node
      pq.sort((a, b) => a.dist - b.dist);
      const current = pq.shift()!;

      if (visited.has(current.id)) continue;
      visited.add(current.id);

      // Check if we reached an exit
      if (exits.includes(current.id)) {
        // Reconstruct path
        const path: string[] = [];
        let node: string | null | undefined = current.id;
        while (node != null) {
          path.unshift(node);
          node = prev.get(node) ?? null;
        }
        return { path, distance: current.dist, exitId: current.id };
      }

      const node = this.nodes.get(current.id);
      if (!node) continue;

      for (const edge of node.edges) {
        if (this.disabledNodes.has(edge.to)) continue;
        if (this.disabledEdges.has(edge.edgeId)) continue;
        if (visited.has(edge.to)) continue;

        const newDist = current.dist + edge.weight;
        const existingDist = dist.get(edge.to);

        if (existingDist === undefined || newDist < existingDist) {
          dist.set(edge.to, newDist);
          prev.set(edge.to, current.id);
          pq.push({ id: edge.to, dist: newDist });
        }
      }
    }

    return null; // No path found
  }

  /**
   * Find shortest path to a specific exit (used for load balancing).
   */
  findShortestPathToSpecificExit(sourceId: string, targetExitId: string): { path: string[]; distance: number } | null {
    if (this.disabledNodes.has(sourceId) || this.disabledNodes.has(targetExitId)) return null;

    const dist = new Map<string, number>();
    const prev = new Map<string, string | null>();
    const visited = new Set<string>();
    const pq: { id: string; dist: number }[] = [];

    dist.set(sourceId, 0);
    prev.set(sourceId, null);
    pq.push({ id: sourceId, dist: 0 });

    while (pq.length > 0) {
      pq.sort((a, b) => a.dist - b.dist);
      const current = pq.shift()!;

      if (visited.has(current.id)) continue;
      visited.add(current.id);

      if (current.id === targetExitId) {
        const path: string[] = [];
        let node: string | null | undefined = current.id;
        while (node != null) {
          path.unshift(node);
          node = prev.get(node) ?? null;
        }
        return { path, distance: current.dist };
      }

      const node = this.nodes.get(current.id);
      if (!node) continue;

      for (const edge of node.edges) {
        if (this.disabledNodes.has(edge.to)) continue;
        if (this.disabledEdges.has(edge.edgeId)) continue;
        if (visited.has(edge.to)) continue;

        const newDist = current.dist + edge.weight;
        const existingDist = dist.get(edge.to);

        if (existingDist === undefined || newDist < existingDist) {
          dist.set(edge.to, newDist);
          prev.set(edge.to, current.id);
          pq.push({ id: edge.to, dist: newDist });
        }
      }
    }

    return null;
  }

  /**
   * Get all available exits sorted by distance from source.
   */
  getAllPathsToExits(sourceId: string): { path: string[]; distance: number; exitId: string }[] {
    const exits = this.getExitNodes();
    const paths: { path: string[]; distance: number; exitId: string }[] = [];

    for (const exitId of exits) {
      const result = this.findShortestPathToSpecificExit(sourceId, exitId);
      if (result) {
        paths.push({ ...result, exitId });
      }
    }

    return paths.sort((a, b) => a.distance - b.distance);
  }
}
