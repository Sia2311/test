export type RoomType = 'classroom' | 'corridor' | 'staircase' | 'exit' | 'hall' | 'office' | 'wc';

export interface Room {
  id: string;
  name: string;
  type: RoomType;
  floor: number;
  capacity: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Edge {
  id: string;
  from: string;
  to: string;
  distance: number; // meters
  width: number; // meters — affects throughput
  isStairs: boolean;
}

export interface Building {
  id: string;
  name: string;
  floors: number;
  rooms: Room[];
  edges: Edge[];
}

export interface FloorData {
  floor: number;
  rooms: Room[];
  edges: Edge[];
}
