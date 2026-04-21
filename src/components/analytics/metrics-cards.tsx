'use client';

import { useSimulationStore } from '@/store/simulation-store';
import { formatTime } from '@/lib/utils';
import { Users, Clock, AlertTriangle, DoorOpen } from 'lucide-react';

export function MetricsCards() {
  const { metrics, occupancy, isSimulationRun } = useSimulationStore();

  const totalPeople = occupancy.reduce((sum, o) => sum + o.personCount, 0);

  const cards = [
    {
      label: 'Людей в здании',
      value: totalPeople.toString(),
      icon: Users,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      label: 'Время эвакуации',
      value: isSimulationRun && metrics ? formatTime(metrics.maxEvacTime) : '--:--',
      icon: Clock,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
    },
    {
      label: 'Узкие места',
      value: isSimulationRun && metrics ? metrics.bottleneckCount.toString() : '-',
      icon: AlertTriangle,
      color: 'text-red-600',
      bg: 'bg-red-50',
    },
    {
      label: 'Доступных выходов',
      value: isSimulationRun && metrics ? metrics.exitLoads.length.toString() : '-',
      icon: DoorOpen,
      color: 'text-green-600',
      bg: 'bg-green-50',
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {cards.map(card => (
        <div
          key={card.label}
          className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm"
        >
          <div className="flex items-center gap-2">
            <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${card.bg}`}>
              <card.icon size={16} className={card.color} />
            </div>
            <div>
              <p className="text-[10px] text-slate-500">{card.label}</p>
              <p className={`text-lg font-bold ${card.color}`}>{card.value}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
