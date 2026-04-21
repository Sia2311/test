'use client';

import { useSimulationStore } from '@/store/simulation-store';
import { CheckCircle, AlertTriangle, XCircle, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Recommendation {
  type: 'success' | 'warning' | 'danger' | 'info';
  text: string;
}

export function Recommendations() {
  const { metrics, isSimulationRun, selectedScenario, building } = useSimulationStore();

  if (!isSimulationRun || !metrics) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h3 className="mb-2 text-sm font-semibold text-slate-800">Рекомендации</h3>
        <div className="flex h-20 items-center justify-center text-xs text-slate-400">
          Запустите симуляцию для получения рекомендаций
        </div>
      </div>
    );
  }

  const recommendations: Recommendation[] = [];

  // Time-based recommendations
  if (metrics.maxEvacTime < 120) {
    recommendations.push({
      type: 'success',
      text: `Общее время эвакуации (${metrics.maxEvacTime}с) в пределах нормы (до 2 мин).`,
    });
  } else if (metrics.maxEvacTime < 300) {
    recommendations.push({
      type: 'warning',
      text: `Время эвакуации (${metrics.maxEvacTime}с) превышает 2 минуты. Рекомендуется оптимизировать маршруты.`,
    });
  } else {
    recommendations.push({
      type: 'danger',
      text: `Критическое время эвакуации (${metrics.maxEvacTime}с)! Необходимо срочно рассмотреть дополнительные выходы.`,
    });
  }

  // Exit load recommendations
  for (const el of metrics.exitLoads) {
    if (el.loadPercent > 100) {
      recommendations.push({
        type: 'danger',
        text: `Выход "${el.exitName}" перегружен (${el.loadPercent}%). Необходимо перераспределение потоков.`,
      });
    } else if (el.loadPercent > 75) {
      recommendations.push({
        type: 'warning',
        text: `Выход "${el.exitName}" загружен на ${el.loadPercent}%. Возможно замедление эвакуации.`,
      });
    }
  }

  // Bottleneck recommendations
  if (metrics.bottleneckCount > 0) {
    const bottleneckNames = metrics.dangerousZones
      .filter(id => !selectedScenario.disabledNodes.includes(id))
      .map(id => building.rooms.find(r => r.id === id)?.name)
      .filter(Boolean)
      .slice(0, 3);
    if (bottleneckNames.length > 0) {
      recommendations.push({
        type: 'warning',
        text: `Обнаружены узкие места: ${bottleneckNames.join(', ')}. Рассмотрите расширение проходов.`,
      });
    }
  }

  // Disabled nodes info
  if (selectedScenario.disabledNodes.length > 0) {
    recommendations.push({
      type: 'info',
      text: `Заблокировано ${selectedScenario.disabledNodes.length} помещений по сценарию "${selectedScenario.name}".`,
    });
  }

  if (metrics.exitLoads.every(el => el.loadPercent < 50)) {
    recommendations.push({
      type: 'success',
      text: 'Все выходы работают в штатном режиме с запасом пропускной способности.',
    });
  }

  const icons = {
    success: CheckCircle,
    warning: AlertTriangle,
    danger: XCircle,
    info: Info,
  };

  const colors = {
    success: 'text-green-600 bg-green-50 border-green-200',
    warning: 'text-amber-600 bg-amber-50 border-amber-200',
    danger: 'text-red-600 bg-red-50 border-red-200',
    info: 'text-blue-600 bg-blue-50 border-blue-200',
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="mb-3 text-sm font-semibold text-slate-800">Рекомендации по безопасности</h3>
      <div className="space-y-2">
        {recommendations.map((rec, i) => {
          const Icon = icons[rec.type];
          return (
            <div key={i} className={cn('flex items-start gap-2 rounded-lg border px-3 py-2', colors[rec.type])}>
              <Icon size={14} className="mt-0.5 flex-shrink-0" />
              <p className="text-xs leading-relaxed">{rec.text}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
