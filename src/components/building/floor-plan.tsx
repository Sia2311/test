'use client';

import { useMemo } from 'react';
import { useSimulationStore } from '@/store/simulation-store';
import { Room, Edge } from '@/types';
import { cn, getRoomTypeColor } from '@/lib/utils';

const SVG_WIDTH = 800;
const SVG_HEIGHT = 420;

export function FloorPlan() {
  const {
    building,
    selectedFloor,
    setSelectedFloor,
    occupancy,
    routes,
    isSimulationRun,
    selectedScenario,
    customDisabledNodes,
    toggleDisabledNode,
  } = useSimulationStore();

  const floorRooms = useMemo(
    () => building.rooms.filter(r => r.floor === selectedFloor),
    [building.rooms, selectedFloor]
  );

  const floorEdges = useMemo(() => {
    const floorRoomIds = new Set(floorRooms.map(r => r.id));
    return building.edges.filter(e => floorRoomIds.has(e.from) && floorRoomIds.has(e.to));
  }, [building.edges, floorRooms]);

  const occupancyMap = useMemo(() => {
    const map = new Map<string, number>();
    for (const o of occupancy) {
      map.set(o.roomId, o.personCount);
    }
    return map;
  }, [occupancy]);

  const disabledNodes = useMemo(
    () => new Set([...selectedScenario.disabledNodes, ...customDisabledNodes]),
    [selectedScenario.disabledNodes, customDisabledNodes]
  );

  const disabledEdges = useMemo(
    () => new Set([...selectedScenario.disabledEdges]),
    [selectedScenario.disabledEdges]
  );

  // Routes on this floor
  const floorRoutes = useMemo(() => {
    if (!isSimulationRun) return [];
    const floorRoomIds = new Set(floorRooms.map(r => r.id));
    return routes.filter(r => r.path.some(p => floorRoomIds.has(p)));
  }, [routes, floorRooms, isSimulationRun]);

  // Build route segments on this floor
  const routeSegments = useMemo(() => {
    const segments: { from: Room; to: Room; count: number }[] = [];
    const segmentMap = new Map<string, number>();
    const roomMap = new Map<string, Room>();
    for (const r of building.rooms) roomMap.set(r.id, r);

    for (const route of floorRoutes) {
      for (let i = 0; i < route.path.length - 1; i++) {
        const fromRoom = roomMap.get(route.path[i]);
        const toRoom = roomMap.get(route.path[i + 1]);
        if (fromRoom && toRoom && fromRoom.floor === selectedFloor && toRoom.floor === selectedFloor) {
          const key = [route.path[i], route.path[i + 1]].sort().join('-');
          segmentMap.set(key, (segmentMap.get(key) || 0) + 1);
        }
      }
    }

    for (const [key, count] of segmentMap.entries()) {
      const [fromId, toId] = key.split('-');
      const from = roomMap.get(fromId);
      const to = roomMap.get(toId);
      if (from && to) segments.push({ from, to, count });
    }
    return segments;
  }, [floorRoutes, building.rooms, selectedFloor]);

  const getRoomCenter = (room: Room) => ({
    x: room.x + room.width / 2,
    y: room.y + room.height / 2,
  });

  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
      {/* Floor tabs */}
      <div className="flex items-center gap-1 border-b border-slate-100 px-4 py-2">
        <span className="mr-2 text-xs font-medium text-slate-500">Этаж:</span>
        {[1, 2, 3].map(floor => (
          <button
            key={floor}
            onClick={() => setSelectedFloor(floor)}
            className={cn(
              'rounded-md px-3 py-1 text-xs font-semibold transition-colors',
              selectedFloor === floor
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
            )}
          >
            {floor}
          </button>
        ))}
        <div className="ml-auto text-[10px] text-slate-400">
          Нажмите на помещение для блокировки
        </div>
      </div>

      {/* SVG Floor Plan */}
      <div className="overflow-x-auto p-2">
        <svg
          viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
          className="w-full"
          style={{ minWidth: 600, maxHeight: 400 }}
        >
          {/* Background */}
          <rect x="0" y="0" width={SVG_WIDTH} height={SVG_HEIGHT} fill="#f8fafc" rx="8" />

          {/* Grid */}
          {Array.from({ length: 20 }).map((_, i) => (
            <line
              key={`grid-v-${i}`}
              x1={i * 40}
              y1={0}
              x2={i * 40}
              y2={SVG_HEIGHT}
              stroke="#e2e8f0"
              strokeWidth={0.5}
            />
          ))}
          {Array.from({ length: 11 }).map((_, i) => (
            <line
              key={`grid-h-${i}`}
              x1={0}
              y1={i * 40}
              x2={SVG_WIDTH}
              y2={i * 40}
              stroke="#e2e8f0"
              strokeWidth={0.5}
            />
          ))}

          {/* Edges (corridors/connections) */}
          {floorEdges.map(edge => {
            const fromRoom = floorRooms.find(r => r.id === edge.from);
            const toRoom = floorRooms.find(r => r.id === edge.to);
            if (!fromRoom || !toRoom) return null;
            const from = getRoomCenter(fromRoom);
            const to = getRoomCenter(toRoom);
            const isDisabled = disabledEdges.has(edge.id);
            return (
              <line
                key={edge.id}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={isDisabled ? '#fca5a5' : '#cbd5e1'}
                strokeWidth={isDisabled ? 1 : 2}
                strokeDasharray={isDisabled ? '4,4' : 'none'}
                opacity={isDisabled ? 0.5 : 0.6}
              />
            );
          })}

          {/* Route segments (animated) */}
          {isSimulationRun && routeSegments.map((seg, i) => {
            const from = getRoomCenter(seg.from);
            const to = getRoomCenter(seg.to);
            const intensity = Math.min(seg.count / 20, 1);
            return (
              <g key={`route-${i}`}>
                <line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={`rgba(34, 197, 94, ${0.3 + intensity * 0.7})`}
                  strokeWidth={2 + intensity * 4}
                  strokeLinecap="round"
                />
                {/* Arrow */}
                <circle
                  cx={(from.x + to.x) / 2}
                  cy={(from.y + to.y) / 2}
                  r={3}
                  fill="#22c55e"
                  opacity={0.8}
                >
                  <animate
                    attributeName="opacity"
                    values="0.4;1;0.4"
                    dur="1.5s"
                    repeatCount="indefinite"
                  />
                </circle>
                <text
                  x={(from.x + to.x) / 2 + 8}
                  y={(from.y + to.y) / 2 - 4}
                  fontSize="9"
                  fill="#16a34a"
                  fontWeight="bold"
                >
                  {seg.count}
                </text>
              </g>
            );
          })}

          {/* Rooms */}
          {floorRooms.map(room => {
            const isDisabled = disabledNodes.has(room.id);
            const people = occupancyMap.get(room.id) || 0;
            const color = getRoomTypeColor(room.type);
            const isExit = room.type === 'exit';
            const isStairs = room.type === 'staircase';

            return (
              <g
                key={room.id}
                onClick={() => toggleDisabledNode(room.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
              >
                {/* Room shape */}
                <rect
                  x={room.x}
                  y={room.y}
                  width={room.width}
                  height={room.height}
                  rx={isExit ? 12 : isStairs ? 8 : 4}
                  fill={isDisabled ? '#fef2f2' : isExit ? '#f0fdf4' : '#ffffff'}
                  stroke={isDisabled ? '#ef4444' : color}
                  strokeWidth={isDisabled ? 2 : isExit ? 2.5 : 1.5}
                  strokeDasharray={isDisabled ? '6,3' : 'none'}
                  opacity={isDisabled ? 0.5 : 1}
                  className="transition-all hover:opacity-80"
                />

                {/* Danger pattern for disabled rooms */}
                {isDisabled && (
                  <>
                    <line x1={room.x} y1={room.y} x2={room.x + room.width} y2={room.y + room.height} stroke="#ef4444" strokeWidth={1} opacity={0.3} />
                    <line x1={room.x + room.width} y1={room.y} x2={room.x} y2={room.y + room.height} stroke="#ef4444" strokeWidth={1} opacity={0.3} />
                  </>
                )}

                {/* Room name */}
                <text
                  x={room.x + room.width / 2}
                  y={room.y + room.height / 2 - (people > 0 ? 6 : 0)}
                  textAnchor="middle"
                  fontSize={room.type === 'corridor' || room.type === 'hall' ? 9 : 10}
                  fontWeight={isExit ? '700' : '500'}
                  fill={isDisabled ? '#ef4444' : isExit ? '#16a34a' : '#334155'}
                >
                  {room.name}
                </text>

                {/* People count */}
                {people > 0 && !isDisabled && (
                  <g>
                    <rect
                      x={room.x + room.width / 2 - 14}
                      y={room.y + room.height / 2 + 2}
                      width={28}
                      height={16}
                      rx={8}
                      fill={color}
                      opacity={0.15}
                    />
                    <text
                      x={room.x + room.width / 2}
                      y={room.y + room.height / 2 + 14}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fill={color}
                    >
                      {people} чел
                    </text>
                  </g>
                )}

                {/* Exit arrow indicator */}
                {isExit && !isDisabled && (
                  <text
                    x={room.x + room.width / 2}
                    y={room.y + room.height + 14}
                    textAnchor="middle"
                    fontSize="12"
                    fill="#16a34a"
                  >
                    ↓ ВЫХОД
                  </text>
                )}

                {/* Stairs indicator */}
                {isStairs && !isDisabled && (
                  <text
                    x={room.x + room.width / 2}
                    y={room.y - 4}
                    textAnchor="middle"
                    fontSize="10"
                    fill="#a855f7"
                  >
                    ↕ Лестн.
                  </text>
                )}
              </g>
            );
          })}

          {/* Floor label */}
          <text x={SVG_WIDTH - 10} y={20} textAnchor="end" fontSize="14" fontWeight="700" fill="#cbd5e1">
            {selectedFloor} ЭТАЖ
          </text>
        </svg>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 px-4 py-2">
        {[
          { color: '#3b82f6', label: 'Аудитория' },
          { color: '#94a3b8', label: 'Коридор' },
          { color: '#a855f7', label: 'Лестница' },
          { color: '#22c55e', label: 'Выход' },
          { color: '#ef4444', label: 'Заблокировано', dashed: true },
        ].map(item => (
          <div key={item.label} className="flex items-center gap-1.5">
            <div
              className="h-2.5 w-4 rounded-sm border"
              style={{
                borderColor: item.color,
                backgroundColor: item.color + '20',
                borderStyle: item.dashed ? 'dashed' : 'solid',
              }}
            />
            <span className="text-[10px] text-slate-500">{item.label}</span>
          </div>
        ))}
        {isSimulationRun && (
          <div className="flex items-center gap-1.5">
            <div className="h-0.5 w-4 rounded bg-green-500" />
            <span className="text-[10px] text-slate-500">Маршрут</span>
          </div>
        )}
      </div>
    </div>
  );
}
