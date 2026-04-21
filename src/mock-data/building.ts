import { Building, Room, Edge } from '@/types';

// 3-floor educational building
const rooms: Room[] = [
  // ===== FLOOR 1 =====
  { id: 'f1-hall', name: 'Главный холл', type: 'hall', floor: 1, capacity: 100, x: 300, y: 200, width: 200, height: 120 },
  { id: 'f1-exit-main', name: 'Главный выход', type: 'exit', floor: 1, capacity: 60, x: 350, y: 340, width: 100, height: 40 },
  { id: 'f1-exit-left', name: 'Выход (левый)', type: 'exit', floor: 1, capacity: 40, x: 30, y: 200, width: 40, height: 60 },
  { id: 'f1-exit-right', name: 'Выход (правый)', type: 'exit', floor: 1, capacity: 40, x: 730, y: 200, width: 40, height: 60 },
  { id: 'f1-corr-left', name: 'Коридор 1Л', type: 'corridor', floor: 1, capacity: 40, x: 80, y: 200, width: 210, height: 40 },
  { id: 'f1-corr-right', name: 'Коридор 1П', type: 'corridor', floor: 1, capacity: 40, x: 510, y: 200, width: 210, height: 40 },
  { id: 'f1-stairs-left', name: 'Лестница 1Л', type: 'staircase', floor: 1, capacity: 20, x: 80, y: 100, width: 60, height: 80 },
  { id: 'f1-stairs-right', name: 'Лестница 1П', type: 'staircase', floor: 1, capacity: 20, x: 660, y: 100, width: 60, height: 80 },
  { id: 'f1-101', name: 'Ауд. 101', type: 'classroom', floor: 1, capacity: 30, x: 160, y: 100, width: 100, height: 80 },
  { id: 'f1-102', name: 'Ауд. 102', type: 'classroom', floor: 1, capacity: 30, x: 160, y: 260, width: 100, height: 80 },
  { id: 'f1-103', name: 'Ауд. 103', type: 'classroom', floor: 1, capacity: 40, x: 540, y: 100, width: 100, height: 80 },
  { id: 'f1-104', name: 'Ауд. 104', type: 'classroom', floor: 1, capacity: 40, x: 540, y: 260, width: 100, height: 80 },
  { id: 'f1-office', name: 'Деканат', type: 'office', floor: 1, capacity: 10, x: 350, y: 100, width: 100, height: 80 },
  { id: 'f1-wc', name: 'Санузел 1', type: 'wc', floor: 1, capacity: 5, x: 470, y: 100, width: 50, height: 80 },

  // ===== FLOOR 2 =====
  { id: 'f2-hall', name: 'Холл 2 этажа', type: 'hall', floor: 2, capacity: 60, x: 300, y: 200, width: 200, height: 80 },
  { id: 'f2-corr-left', name: 'Коридор 2Л', type: 'corridor', floor: 2, capacity: 40, x: 80, y: 200, width: 210, height: 40 },
  { id: 'f2-corr-right', name: 'Коридор 2П', type: 'corridor', floor: 2, capacity: 40, x: 510, y: 200, width: 210, height: 40 },
  { id: 'f2-stairs-left', name: 'Лестница 2Л', type: 'staircase', floor: 2, capacity: 20, x: 80, y: 100, width: 60, height: 80 },
  { id: 'f2-stairs-right', name: 'Лестница 2П', type: 'staircase', floor: 2, capacity: 20, x: 660, y: 100, width: 60, height: 80 },
  { id: 'f2-201', name: 'Ауд. 201', type: 'classroom', floor: 2, capacity: 35, x: 160, y: 100, width: 100, height: 80 },
  { id: 'f2-202', name: 'Ауд. 202', type: 'classroom', floor: 2, capacity: 35, x: 160, y: 260, width: 100, height: 80 },
  { id: 'f2-203', name: 'Ауд. 203', type: 'classroom', floor: 2, capacity: 50, x: 350, y: 100, width: 120, height: 80 },
  { id: 'f2-204', name: 'Ауд. 204', type: 'classroom', floor: 2, capacity: 35, x: 540, y: 100, width: 100, height: 80 },
  { id: 'f2-205', name: 'Ауд. 205', type: 'classroom', floor: 2, capacity: 35, x: 540, y: 260, width: 100, height: 80 },
  { id: 'f2-wc', name: 'Санузел 2', type: 'wc', floor: 2, capacity: 5, x: 490, y: 100, width: 40, height: 80 },

  // ===== FLOOR 3 =====
  { id: 'f3-hall', name: 'Холл 3 этажа', type: 'hall', floor: 3, capacity: 60, x: 300, y: 200, width: 200, height: 80 },
  { id: 'f3-corr-left', name: 'Коридор 3Л', type: 'corridor', floor: 3, capacity: 40, x: 80, y: 200, width: 210, height: 40 },
  { id: 'f3-corr-right', name: 'Коридор 3П', type: 'corridor', floor: 3, capacity: 40, x: 510, y: 200, width: 210, height: 40 },
  { id: 'f3-stairs-left', name: 'Лестница 3Л', type: 'staircase', floor: 3, capacity: 20, x: 80, y: 100, width: 60, height: 80 },
  { id: 'f3-stairs-right', name: 'Лестница 3П', type: 'staircase', floor: 3, capacity: 20, x: 660, y: 100, width: 60, height: 80 },
  { id: 'f3-301', name: 'Ауд. 301', type: 'classroom', floor: 3, capacity: 40, x: 160, y: 100, width: 100, height: 80 },
  { id: 'f3-302', name: 'Ауд. 302', type: 'classroom', floor: 3, capacity: 40, x: 160, y: 260, width: 100, height: 80 },
  { id: 'f3-303', name: 'Ауд. 303', type: 'classroom', floor: 3, capacity: 60, x: 350, y: 100, width: 120, height: 80 },
  { id: 'f3-304', name: 'Ауд. 304', type: 'classroom', floor: 3, capacity: 40, x: 540, y: 100, width: 100, height: 80 },
  { id: 'f3-305', name: 'Ауд. 305', type: 'classroom', floor: 3, capacity: 40, x: 540, y: 260, width: 100, height: 80 },
  { id: 'f3-wc', name: 'Санузел 3', type: 'wc', floor: 3, capacity: 5, x: 490, y: 100, width: 40, height: 80 },
];

const edges: Edge[] = [
  // ===== FLOOR 1 CONNECTIONS =====
  { id: 'e-f1-hall-exit-main', from: 'f1-hall', to: 'f1-exit-main', distance: 10, width: 4, isStairs: false },
  { id: 'e-f1-hall-corr-left', from: 'f1-hall', to: 'f1-corr-left', distance: 15, width: 3, isStairs: false },
  { id: 'e-f1-hall-corr-right', from: 'f1-hall', to: 'f1-corr-right', distance: 15, width: 3, isStairs: false },
  { id: 'e-f1-corr-left-exit-left', from: 'f1-corr-left', to: 'f1-exit-left', distance: 12, width: 2, isStairs: false },
  { id: 'e-f1-corr-right-exit-right', from: 'f1-corr-right', to: 'f1-exit-right', distance: 12, width: 2, isStairs: false },
  { id: 'e-f1-corr-left-stairs-left', from: 'f1-corr-left', to: 'f1-stairs-left', distance: 5, width: 2, isStairs: false },
  { id: 'e-f1-corr-right-stairs-right', from: 'f1-corr-right', to: 'f1-stairs-right', distance: 5, width: 2, isStairs: false },
  { id: 'e-f1-corr-left-101', from: 'f1-corr-left', to: 'f1-101', distance: 3, width: 1.5, isStairs: false },
  { id: 'e-f1-corr-left-102', from: 'f1-corr-left', to: 'f1-102', distance: 3, width: 1.5, isStairs: false },
  { id: 'e-f1-corr-right-103', from: 'f1-corr-right', to: 'f1-103', distance: 3, width: 1.5, isStairs: false },
  { id: 'e-f1-corr-right-104', from: 'f1-corr-right', to: 'f1-104', distance: 3, width: 1.5, isStairs: false },
  { id: 'e-f1-hall-office', from: 'f1-hall', to: 'f1-office', distance: 5, width: 1.5, isStairs: false },
  { id: 'e-f1-hall-wc', from: 'f1-hall', to: 'f1-wc', distance: 8, width: 1, isStairs: false },

  // ===== FLOOR 2 CONNECTIONS =====
  { id: 'e-f2-hall-corr-left', from: 'f2-hall', to: 'f2-corr-left', distance: 15, width: 3, isStairs: false },
  { id: 'e-f2-hall-corr-right', from: 'f2-hall', to: 'f2-corr-right', distance: 15, width: 3, isStairs: false },
  { id: 'e-f2-corr-left-stairs-left', from: 'f2-corr-left', to: 'f2-stairs-left', distance: 5, width: 2, isStairs: false },
  { id: 'e-f2-corr-right-stairs-right', from: 'f2-corr-right', to: 'f2-stairs-right', distance: 5, width: 2, isStairs: false },
  { id: 'e-f2-corr-left-201', from: 'f2-corr-left', to: 'f2-201', distance: 3, width: 1.5, isStairs: false },
  { id: 'e-f2-corr-left-202', from: 'f2-corr-left', to: 'f2-202', distance: 3, width: 1.5, isStairs: false },
  { id: 'e-f2-hall-203', from: 'f2-hall', to: 'f2-203', distance: 4, width: 2, isStairs: false },
  { id: 'e-f2-corr-right-204', from: 'f2-corr-right', to: 'f2-204', distance: 3, width: 1.5, isStairs: false },
  { id: 'e-f2-corr-right-205', from: 'f2-corr-right', to: 'f2-205', distance: 3, width: 1.5, isStairs: false },
  { id: 'e-f2-hall-wc', from: 'f2-hall', to: 'f2-wc', distance: 8, width: 1, isStairs: false },

  // ===== FLOOR 3 CONNECTIONS =====
  { id: 'e-f3-hall-corr-left', from: 'f3-hall', to: 'f3-corr-left', distance: 15, width: 3, isStairs: false },
  { id: 'e-f3-hall-corr-right', from: 'f3-hall', to: 'f3-corr-right', distance: 15, width: 3, isStairs: false },
  { id: 'e-f3-corr-left-stairs-left', from: 'f3-corr-left', to: 'f3-stairs-left', distance: 5, width: 2, isStairs: false },
  { id: 'e-f3-corr-right-stairs-right', from: 'f3-corr-right', to: 'f3-stairs-right', distance: 5, width: 2, isStairs: false },
  { id: 'e-f3-corr-left-301', from: 'f3-corr-left', to: 'f3-301', distance: 3, width: 1.5, isStairs: false },
  { id: 'e-f3-corr-left-302', from: 'f3-corr-left', to: 'f3-302', distance: 3, width: 1.5, isStairs: false },
  { id: 'e-f3-hall-303', from: 'f3-hall', to: 'f3-303', distance: 4, width: 2, isStairs: false },
  { id: 'e-f3-corr-right-304', from: 'f3-corr-right', to: 'f3-304', distance: 3, width: 1.5, isStairs: false },
  { id: 'e-f3-corr-right-305', from: 'f3-corr-right', to: 'f3-305', distance: 3, width: 1.5, isStairs: false },
  { id: 'e-f3-hall-wc', from: 'f3-hall', to: 'f3-wc', distance: 8, width: 1, isStairs: false },

  // ===== INTER-FLOOR (STAIRS) =====
  { id: 'e-stairs-left-1-2', from: 'f1-stairs-left', to: 'f2-stairs-left', distance: 8, width: 1.5, isStairs: true },
  { id: 'e-stairs-left-2-3', from: 'f2-stairs-left', to: 'f3-stairs-left', distance: 8, width: 1.5, isStairs: true },
  { id: 'e-stairs-right-1-2', from: 'f1-stairs-right', to: 'f2-stairs-right', distance: 8, width: 1.5, isStairs: true },
  { id: 'e-stairs-right-2-3', from: 'f2-stairs-right', to: 'f3-stairs-right', distance: 8, width: 1.5, isStairs: true },
];

export const mockBuilding: Building = {
  id: 'building-1',
  name: 'Учебный корпус №1',
  floors: 3,
  rooms,
  edges,
};

export function getRoomsByFloor(floor: number): Room[] {
  return rooms.filter(r => r.floor === floor);
}

export function getEdgesByFloor(floor: number): Edge[] {
  const floorRoomIds = new Set(rooms.filter(r => r.floor === floor).map(r => r.id));
  return edges.filter(e => floorRoomIds.has(e.from) && floorRoomIds.has(e.to));
}

export function getInterFloorEdges(): Edge[] {
  return edges.filter(e => e.isStairs);
}
