'use client';

import { useSimulationStore } from '@/store/simulation-store';
import { cn, getRoomTypeLabel } from '@/lib/utils';

export function ZoneStats() {
  const { building, occupancy, metrics, isSimulationRun, selectedScenario } = useSimulationStore();

  const occupancyMap = new Map<string, number>();
  for (const o of occupancy) {
    occupancyMap.set(o.roomId, o.personCount);
  }

  const dangerousZones = new Set(metrics?.dangerousZones || []);

  // Only rooms with people or that are dangerous
  const relevantRooms = building.rooms.filter(room => {
    const people = occupancyMap.get(room.id) || 0;
    return people > 0 || dangerousZones.has(room.id);
  });

  // Group by floor
  const floors = [1, 2, 3];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="mb-1 text-sm font-semibold text-slate-800">Статистика по зонам</h3>
      <p className="mb-3 text-[10px] text-slate-400">Количество людей и статус помещений</p>

      <div className="space-y-3">
        {floors.map(floor => {
          const floorRooms = relevantRooms.filter(r => r.floor === floor);
          if (floorRooms.length === 0) return null;

          return (
            <div key={floor}>
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                {floor} этаж
              </p>
              <div className="space-y-0.5">
                {floorRooms.map(room => {
                  const people = occupancyMap.get(room.id) || 0;
                  const isDangerous = dangerousZones.has(room.id);
                  const isDisabled = selectedScenario.disabledNodes.includes(room.id);
                  const utilization = room.capacity > 0 ? Math.round((people / room.capacity) * 100) : 0;

                  return (
                    <div
                      key={room.id}
                      className={cn(
                        'flex items-center gap-2 rounded-md px-2 py-1 text-xs',
                        isDisabled ? 'bg-red-50' : isDangerous ? 'bg-amber-50' : 'bg-slate-50'
                      )}
                    >
                      <span className={cn(
                        'font-medium',
                        isDisabled ? 'text-red-600' : 'text-slate-700'
                      )}>
                        {room.name}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {getRoomTypeLabel(room.type)}
                      </span>
                      <div className="ml-auto flex items-center gap-2">
                        {isDisabled && (
                          <span className="rounded bg-red-100 px-1.5 py-0.5 text-[10px] font-medium text-red-700">
                            Заблокировано
                          </span>
                        )}
                        {isDangerous && !isDisabled && (
                          <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-medium text-amber-700">
                            Узкое место
                          </span>
                        )}
                        {people > 0 && (
                          <>
                            <span className="text-slate-600 font-medium">{people} чел.</span>
                            <div className="h-1 w-12 rounded-full bg-slate-200 overflow-hidden">
                              <div
                                className={cn(
                                  'h-full rounded-full transition-all',
                                  utilization > 80 ? 'bg-red-500' : utilization > 50 ? 'bg-amber-500' : 'bg-green-500'
                                )}
                                style={{ width: `${Math.min(utilization, 100)}%` }}
                              />
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
