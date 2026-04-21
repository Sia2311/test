'use client';

import { Header } from '@/components/layout/header';
import { TimeScenarioPanel } from '@/components/controls/time-scenario-panel';
import { FloorPlan } from '@/components/building/floor-plan';
import { MetricsCards } from '@/components/analytics/metrics-cards';
import { ExitLoadChart } from '@/components/analytics/exit-load-chart';
import { EvacuationTimeline } from '@/components/analytics/evacuation-timeline';
import { ZoneStats } from '@/components/analytics/zone-stats';
import { Recommendations } from '@/components/analytics/recommendations';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-screen-2xl px-4 py-4">
        {/* Metrics row */}
        <div className="mb-4">
          <MetricsCards />
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left sidebar — Controls */}
          <div className="lg:col-span-3">
            <TimeScenarioPanel />
          </div>

          {/* Center — Floor Plan */}
          <div className="lg:col-span-6">
            <FloorPlan />
          </div>

          {/* Right sidebar — Zone stats */}
          <div className="lg:col-span-3">
            <ZoneStats />
          </div>
        </div>

        {/* Analytics row */}
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <ExitLoadChart />
          <EvacuationTimeline />
          <Recommendations />
        </div>
      </main>
    </div>
  );
}
