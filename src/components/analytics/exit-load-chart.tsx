'use client';

import { useSimulationStore } from '@/store/simulation-store';
import { getLoadColor, formatTime } from '@/lib/utils';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export function ExitLoadChart() {
  const { metrics, isSimulationRun } = useSimulationStore();

  if (!isSimulationRun || !metrics) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h3 className="mb-2 text-sm font-semibold text-slate-800">Загрузка выходов</h3>
        <div className="flex h-48 items-center justify-center text-xs text-slate-400">
          Запустите симуляцию для просмотра данных
        </div>
      </div>
    );
  }

  const data = metrics.exitLoads.map(el => ({
    name: el.exitName,
    people: el.personCount,
    capacity: el.capacity,
    load: el.loadPercent,
    clearTime: el.estimatedClearTime,
  }));

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="mb-1 text-sm font-semibold text-slate-800">Загрузка выходов</h3>
      <p className="mb-3 text-[10px] text-slate-400">Количество людей на каждый выход</p>

      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data} barSize={32}>
          <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} />
          <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} />
          <Tooltip
            contentStyle={{ fontSize: 11, borderRadius: 8 }}
            formatter={(value) => [`${value} чел.`, 'Людей']}
          />
          <Bar dataKey="people" radius={[4, 4, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getLoadColor(entry.load)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Load details */}
      <div className="mt-2 space-y-1.5">
        {metrics.exitLoads.map(el => (
          <div key={el.exitId} className="flex items-center gap-2 text-xs">
            <div
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: getLoadColor(el.loadPercent) }}
            />
            <span className="text-slate-600">{el.exitName}</span>
            <div className="ml-auto flex items-center gap-3">
              <span className="text-slate-400">{el.personCount}/{el.capacity} чел.</span>
              <span className="font-medium" style={{ color: getLoadColor(el.loadPercent) }}>
                {el.loadPercent}%
              </span>
              <span className="text-slate-400">{formatTime(el.estimatedClearTime)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
