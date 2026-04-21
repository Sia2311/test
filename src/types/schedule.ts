export interface ScheduleEntry {
  id: string;
  dayOfWeek: number; // 1-5
  timeSlot: string; // e.g. "09:00-10:30"
  startTime: string; // "09:00"
  endTime: string; // "10:30"
  subject: string;
  group: string;
  teacher: string;
  roomId: string;
  studentCount: number;
}

export interface Person {
  id: string;
  name: string;
  role: 'student' | 'teacher' | 'staff';
  currentRoomId: string;
}

export interface OccupancySnapshot {
  roomId: string;
  personCount: number;
  persons: Person[];
}
