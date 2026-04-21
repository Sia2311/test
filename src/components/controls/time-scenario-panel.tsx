'use client';

import { useSimulationStore } from '@/store/simulation-store';
import { dayNames, timeSlots } from '@/mock-data';
import { cn, getSeverityColor } from '@/lib/utils';
import { Calendar, Clock, AlertTriangle, Play, RotateCcw } from 'lucide-react';

export function TimeScenarioPanel() {
  const {
    selectedDay,
    selectedTime,
    selectedScenario,
    scenarios,
    isSimulationRun,
    setSelectedDay,
    setSelectedTime,
    setSelectedScenario,
    runSimulation,
    resetSimulation,
    occupancy,
  } = useSimulationStore();

  const totalPeople = occupancy.reduce((sum, o) => sum + o.personCount, 0);

  return (
    <div className="space-y-4">
      {/* Time Selection */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-800">
          <Clock size={14} className="text-blue-500" />
          Время моделирования
        </h3>

        <div className="mb-3">
          <label className="mb-1 block text-xs text-slate-500">День недели</label>
          <div className="flex flex-wrap gap-1">
            {[1, 2, 3, 4, 5].map(day => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={cn(
                  'rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors',
                  selectedDay === day
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                )}
              >
                {dayNames[day]?.slice(0, 2)}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs text-slate-500">Время занятий</label>
          <div className="flex flex-wrap gap-1">
            {timeSlots.map(slot => {
              const midTime = slot.split('-')[0];
              const endTime = slot.split('-')[1];
              // Compute a mid-time for the slot
              const mid = midTime.replace(':', '') < endTime.replace(':', '')
                ? midTime.slice(0, 3) + String(Math.floor((parseInt(midTime.slice(3)) + parseInt(endTime.slice(3))) / 2)).padStart(2, '0')
                : midTime;
              return (
                <button
                  key={slot}
                  onClick={() => setSelectedTime(mid.length === 5 ? mid : midTime)}
                  className={cn(
                    'rounded-md px-2 py-1.5 text-xs font-medium transition-colors',
                    selectedTime >= midTime && selectedTime <= endTime
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  )}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2">
          <Calendar size={12} className="text-blue-600" />
          <span className="text-xs text-blue-700">
            {dayNames[selectedDay]}, {selectedTime} — в здании <strong>{totalPeople}</strong> чел.
          </span>
        </div>
      </div>

      {/* Scenario Selection */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-800">
          <AlertTriangle size={14} className="text-amber-500" />
          Сценарий ЧС
        </h3>

        <div className="space-y-1.5">
          {scenarios.map(scenario => (
            <button
              key={scenario.id}
              onClick={() => setSelectedScenario(scenario)}
              className={cn(
                'w-full rounded-lg border px-3 py-2 text-left transition-all',
                selectedScenario.id === scenario.id
                  ? 'border-blue-300 bg-blue-50 ring-1 ring-blue-200'
                  : 'border-slate-150 bg-white hover:border-slate-300 hover:bg-slate-50'
              )}
            >
              <div className="flex items-center gap-2">
                <span className="text-sm">{scenario.icon}</span>
                <span className="text-xs font-medium text-slate-800">{scenario.name}</span>
                <span className={cn('ml-auto rounded-full px-1.5 py-0.5 text-[10px] font-medium', getSeverityColor(scenario.severity))}>
                  {scenario.severity === 'low' ? 'Низкий' : scenario.severity === 'medium' ? 'Средний' : scenario.severity === 'high' ? 'Высокий' : 'Критич.'}
                </span>
              </div>
              {selectedScenario.id === scenario.id && (
                <p className="mt-1 text-[11px] leading-relaxed text-slate-500">{scenario.description}</p>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Run Button */}
      <div className="flex gap-2">
        <button
          onClick={runSimulation}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-red-200 transition-all hover:bg-red-700 hover:shadow-red-300 active:scale-[0.98]"
        >
          <Play size={16} />
          {isSimulationRun ? 'Пересчитать' : 'Запустить эвакуацию'}
        </button>
        {isSimulationRun && (
          <button
            onClick={resetSimulation}
            className="flex items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-600 transition-colors hover:bg-slate-50"
          >
            <RotateCcw size={14} />
          </button>
        )}
      </div>
    </div>
  );
}
