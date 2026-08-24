/** Festivos de Colombia (fijos + Ley Emiliani + Semana Santa) */

export type ColombiaHoliday = {
  date: string; // YYYY-MM-DD
  name: string;
};

function pad(n: number) {
  return String(n).padStart(2, '0');
}

export function toDateKey(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function fromParts(year: number, monthIndex: number, day: number): Date {
  return new Date(year, monthIndex, day);
}

function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

/** Algoritmo de Meeus/Jones/Butcher — domingo de Pascua */
export function easterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return fromParts(year, month - 1, day);
}

/** Mueve al lunes siguiente si no cae lunes (Ley Emiliani) */
function emiliani(date: Date): Date {
  const day = date.getDay(); // 0 domingo … 1 lunes
  if (day === 1) return date;
  const daysUntilMonday = (8 - day) % 7 || 7;
  return addDays(date, daysUntilMonday);
}

export function getColombiaHolidays(year: number): ColombiaHoliday[] {
  const easter = easterSunday(year);
  const list: ColombiaHoliday[] = [
    { date: toDateKey(fromParts(year, 0, 1)), name: 'Año Nuevo' },
    { date: toDateKey(emiliani(fromParts(year, 0, 6))), name: 'Reyes Magos' },
    { date: toDateKey(emiliani(fromParts(year, 2, 19))), name: 'San José' },
    { date: toDateKey(addDays(easter, -3)), name: 'Jueves Santo' },
    { date: toDateKey(addDays(easter, -2)), name: 'Viernes Santo' },
    { date: toDateKey(fromParts(year, 4, 1)), name: 'Día del Trabajo' },
    { date: toDateKey(emiliani(addDays(easter, 39))), name: 'Ascensión del Señor' },
    { date: toDateKey(emiliani(addDays(easter, 60))), name: 'Corpus Christi' },
    { date: toDateKey(emiliani(addDays(easter, 71))), name: 'Sagrado Corazón' },
    { date: toDateKey(emiliani(fromParts(year, 5, 29))), name: 'San Pedro y San Pablo' },
    { date: toDateKey(fromParts(year, 6, 20)), name: 'Independencia de Colombia' },
    { date: toDateKey(fromParts(year, 7, 7)), name: 'Batalla de Boyacá' },
    { date: toDateKey(emiliani(fromParts(year, 7, 15))), name: 'Asunción de la Virgen' },
    { date: toDateKey(emiliani(fromParts(year, 9, 12))), name: 'Día de la Raza' },
    { date: toDateKey(emiliani(fromParts(year, 10, 1))), name: 'Todos los Santos' },
    { date: toDateKey(emiliani(fromParts(year, 10, 11))), name: 'Independencia de Cartagena' },
    { date: toDateKey(fromParts(year, 11, 8)), name: 'Inmaculada Concepción' },
    { date: toDateKey(fromParts(year, 11, 25)), name: 'Navidad' },
  ];

  const byDate = new Map<string, ColombiaHoliday>();
  for (const holiday of list) {
    byDate.set(holiday.date, holiday);
  }
  return [...byDate.values()].sort((a, b) => a.date.localeCompare(b.date));
}

export function getHolidayMap(years: number[]): Map<string, string> {
  const map = new Map<string, string>();
  for (const year of years) {
    for (const holiday of getColombiaHolidays(year)) {
      map.set(holiday.date, holiday.name);
    }
  }
  return map;
}

export function isSunday(date: Date): boolean {
  return date.getDay() === 0;
}

export function isClosedDay(date: Date, holidayMap: Map<string, string>): boolean {
  return isSunday(date) || holidayMap.has(toDateKey(date));
}
