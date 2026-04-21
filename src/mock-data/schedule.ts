import { ScheduleEntry, OccupancySnapshot, Person } from '@/types';

export const mockSchedule: ScheduleEntry[] = [
  // Monday time slot 09:00-10:30
  { id: 's1', dayOfWeek: 1, timeSlot: '09:00-10:30', startTime: '09:00', endTime: '10:30', subject: 'Математический анализ', group: 'ИТ-101', teacher: 'Иванов А.П.', roomId: 'f1-101', studentCount: 25 },
  { id: 's2', dayOfWeek: 1, timeSlot: '09:00-10:30', startTime: '09:00', endTime: '10:30', subject: 'Физика', group: 'ИТ-102', teacher: 'Петрова М.В.', roomId: 'f1-103', studentCount: 30 },
  { id: 's3', dayOfWeek: 1, timeSlot: '09:00-10:30', startTime: '09:00', endTime: '10:30', subject: 'Программирование', group: 'ИТ-201', teacher: 'Сидоров К.Н.', roomId: 'f2-201', studentCount: 28 },
  { id: 's4', dayOfWeek: 1, timeSlot: '09:00-10:30', startTime: '09:00', endTime: '10:30', subject: 'Базы данных', group: 'ИТ-202', teacher: 'Козлова Е.А.', roomId: 'f2-203', studentCount: 35 },
  { id: 's5', dayOfWeek: 1, timeSlot: '09:00-10:30', startTime: '09:00', endTime: '10:30', subject: 'Алгоритмы', group: 'ИТ-301', teacher: 'Морозов Д.В.', roomId: 'f3-301', studentCount: 32 },
  { id: 's6', dayOfWeek: 1, timeSlot: '09:00-10:30', startTime: '09:00', endTime: '10:30', subject: 'Сети', group: 'ИТ-302', teacher: 'Волкова Н.С.', roomId: 'f3-303', studentCount: 45 },

  // Monday time slot 10:45-12:15
  { id: 's7', dayOfWeek: 1, timeSlot: '10:45-12:15', startTime: '10:45', endTime: '12:15', subject: 'Английский язык', group: 'ИТ-101', teacher: 'Белова Т.И.', roomId: 'f1-102', studentCount: 25 },
  { id: 's8', dayOfWeek: 1, timeSlot: '10:45-12:15', startTime: '10:45', endTime: '12:15', subject: 'Дискретная математика', group: 'ИТ-102', teacher: 'Иванов А.П.', roomId: 'f1-104', studentCount: 30 },
  { id: 's9', dayOfWeek: 1, timeSlot: '10:45-12:15', startTime: '10:45', endTime: '12:15', subject: 'ООП', group: 'ИТ-201', teacher: 'Сидоров К.Н.', roomId: 'f2-204', studentCount: 28 },
  { id: 's10', dayOfWeek: 1, timeSlot: '10:45-12:15', startTime: '10:45', endTime: '12:15', subject: 'Веб-разработка', group: 'ИТ-202', teacher: 'Новиков А.М.', roomId: 'f2-205', studentCount: 35 },
  { id: 's11', dayOfWeek: 1, timeSlot: '10:45-12:15', startTime: '10:45', endTime: '12:15', subject: 'Машинное обучение', group: 'ИТ-301', teacher: 'Морозов Д.В.', roomId: 'f3-303', studentCount: 32 },
  { id: 's12', dayOfWeek: 1, timeSlot: '10:45-12:15', startTime: '10:45', endTime: '12:15', subject: 'Операционные системы', group: 'ИТ-302', teacher: 'Волкова Н.С.', roomId: 'f3-304', studentCount: 40 },

  // Monday time slot 13:00-14:30
  { id: 's13', dayOfWeek: 1, timeSlot: '13:00-14:30', startTime: '13:00', endTime: '14:30', subject: 'Линейная алгебра', group: 'ИТ-101', teacher: 'Иванов А.П.', roomId: 'f2-201', studentCount: 25 },
  { id: 's14', dayOfWeek: 1, timeSlot: '13:00-14:30', startTime: '13:00', endTime: '14:30', subject: 'Электроника', group: 'ИТ-102', teacher: 'Кузнецов В.Г.', roomId: 'f2-202', studentCount: 30 },
  { id: 's15', dayOfWeek: 1, timeSlot: '13:00-14:30', startTime: '13:00', endTime: '14:30', subject: 'Тестирование ПО', group: 'ИТ-201', teacher: 'Козлова Е.А.', roomId: 'f3-301', studentCount: 28 },
  { id: 's16', dayOfWeek: 1, timeSlot: '13:00-14:30', startTime: '13:00', endTime: '14:30', subject: 'Проектирование БД', group: 'ИТ-301', teacher: 'Новиков А.М.', roomId: 'f3-305', studentCount: 32 },
];

export const timeSlots = [
  '09:00-10:30',
  '10:45-12:15',
  '13:00-14:30',
  '14:45-16:15',
  '16:30-18:00',
];

export const dayNames: Record<number, string> = {
  1: 'Понедельник',
  2: 'Вторник',
  3: 'Среда',
  4: 'Четверг',
  5: 'Пятница',
};

let personIdCounter = 0;
function generatePersons(roomId: string, count: number, teacher: string): Person[] {
  const persons: Person[] = [];
  persons.push({
    id: `teacher-${personIdCounter++}`,
    name: teacher,
    role: 'teacher',
    currentRoomId: roomId,
  });
  for (let i = 0; i < count; i++) {
    persons.push({
      id: `student-${personIdCounter++}`,
      name: `Студент ${personIdCounter}`,
      role: 'student',
      currentRoomId: roomId,
    });
  }
  return persons;
}

// Staff always present
const staffPersons: Person[] = [
  { id: 'staff-1', name: 'Администратор', role: 'staff', currentRoomId: 'f1-office' },
  { id: 'staff-2', name: 'Секретарь', role: 'staff', currentRoomId: 'f1-office' },
  { id: 'staff-3', name: 'Охранник', role: 'staff', currentRoomId: 'f1-hall' },
  { id: 'staff-4', name: 'Уборщик 1', role: 'staff', currentRoomId: 'f1-corr-left' },
  { id: 'staff-5', name: 'Уборщик 2', role: 'staff', currentRoomId: 'f2-corr-right' },
];

export function getOccupancyForTime(dayOfWeek: number, time: string): OccupancySnapshot[] {
  personIdCounter = 0;
  const activeClasses = mockSchedule.filter(s => {
    if (s.dayOfWeek !== dayOfWeek) return false;
    return s.startTime <= time && s.endTime > time;
  });

  const roomOccupancy = new Map<string, { persons: Person[]; count: number }>();

  // Add staff
  for (const s of staffPersons) {
    const existing = roomOccupancy.get(s.currentRoomId) || { persons: [], count: 0 };
    existing.persons.push(s);
    existing.count++;
    roomOccupancy.set(s.currentRoomId, existing);
  }

  // Add class occupants
  for (const cls of activeClasses) {
    const persons = generatePersons(cls.roomId, cls.studentCount, cls.teacher);
    const existing = roomOccupancy.get(cls.roomId) || { persons: [], count: 0 };
    existing.persons.push(...persons);
    existing.count += persons.length;
    roomOccupancy.set(cls.roomId, existing);
  }

  // Some random people in corridors/halls between classes
  if (time >= '10:30' && time <= '10:45') {
    const hallPersons: Person[] = [];
    for (let i = 0; i < 15; i++) {
      hallPersons.push({
        id: `transit-${i}`,
        name: `Студент (переход) ${i}`,
        role: 'student',
        currentRoomId: 'f1-hall',
      });
    }
    const existing = roomOccupancy.get('f1-hall') || { persons: [], count: 0 };
    existing.persons.push(...hallPersons);
    existing.count += hallPersons.length;
    roomOccupancy.set('f1-hall', existing);
  }

  return Array.from(roomOccupancy.entries()).map(([roomId, data]) => ({
    roomId,
    personCount: data.count,
    persons: data.persons,
  }));
}
