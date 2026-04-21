import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTime(seconds: number): string {
  const min = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60);
  return `${min}:${sec.toString().padStart(2, '0')}`;
}

export function getLoadColor(percent: number): string {
  if (percent < 50) return '#22c55e'; // green
  if (percent < 75) return '#f59e0b'; // amber
  if (percent < 90) return '#f97316'; // orange
  return '#ef4444'; // red
}

export function getSeverityColor(severity: string): string {
  switch (severity) {
    case 'low': return 'bg-blue-100 text-blue-800';
    case 'medium': return 'bg-yellow-100 text-yellow-800';
    case 'high': return 'bg-orange-100 text-orange-800';
    case 'critical': return 'bg-red-100 text-red-800';
    default: return 'bg-gray-100 text-gray-800';
  }
}

export function getRoomTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    classroom: 'Аудитория',
    corridor: 'Коридор',
    staircase: 'Лестница',
    exit: 'Выход',
    hall: 'Холл',
    office: 'Кабинет',
    wc: 'Санузел',
  };
  return labels[type] || type;
}

export function getRoomTypeColor(type: string): string {
  const colors: Record<string, string> = {
    classroom: '#3b82f6',
    corridor: '#94a3b8',
    staircase: '#a855f7',
    exit: '#22c55e',
    hall: '#64748b',
    office: '#06b6d4',
    wc: '#6b7280',
  };
  return colors[type] || '#9ca3af';
}
