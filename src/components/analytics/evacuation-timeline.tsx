'use client';

import { useSimulationStore } from '@/store/simulation-store';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export function EvacuationTimeline() {
  const { metrics, isSimulationRun } = useSimulationStore();

  if (!isSimulationRun || !metrics) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h3 className="mb-2 text-sm font-semibold text-slate-800">Распределение по времени</h3>
        <div className="flex h-48 items-center justify-center text-xs text-slate-400">
          Запустите симуляцию для просмотра данных
        </div>
      </div>
    );
  }

  // Cumulative distribution
  const data = metrics.timeDistribution.reduce<{ time: string; rawTime: number; evacuated: number; perBucket: number }[]>(
    (acc, d) => {
      const prev = acc.length > 0 ? acc[acc.length - 1].evacuated : 0;
      acc.push({
        time: `${d.time}с`,
        rawTime: d.time,
        evacuated: prev + d.count,
        perBucket: d.count,
      });
      return acc;
    },
    []
  );

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="mb-1 text-sm font-semibold text-slate-800">Динамика эвакуации</h3>
      <p className="mb-3 text-[10px] text-slate-400">Накопленное число эвакуированных по времени</p>

      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorEvac" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#22c55e" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <XAxis dataKey="time" tick={{ fontSize: 10, fill: '#64748b' }} />
          <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} />
          <Tooltip
            contentStyle={{ fontSize: 11, borderRadius: 8 }}
            formatter={(value) => [`${value} чел.`, 'Эвакуировано']}
          />
          <Area
            type="monotone"
            dataKey="evacuated"
            stroke="#22c55e"
            strokeWidth={2}
            fill="url(#colorEvac)"
          />
        </AreaChart>
      </ResponsiveContainer>

      <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
        <span>Среднее время: {metrics.averageEvacTime}с</span>
        <span>Макс. время: {metrics.maxEvacTime}с</span>
        <span>Всего: {metrics.totalPeople} чел.</span>
      </div>
    </div>
  );
}
