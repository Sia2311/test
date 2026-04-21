'use client';

import { ShieldAlert } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-screen-2xl items-center gap-3 px-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-600 text-white">
            <ShieldAlert size={18} />
          </div>
          <div>
            <h1 className="text-sm font-bold leading-tight text-slate-900">
              ЭвакуПлан
            </h1>
            <p className="text-[10px] leading-tight text-slate-500">
              Система моделирования эвакуации
            </p>
          </div>
        </div>
        <div className="ml-auto flex items-center gap-2 text-xs text-slate-500">
          <span className="hidden sm:inline">Учебный корпус №1</span>
          <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
          <span className="text-green-600 font-medium">Система активна</span>
        </div>
      </div>
    </header>
  );
}
