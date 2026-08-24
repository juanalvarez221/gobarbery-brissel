import { isClosedDay, toDateKey } from '@/lib/colombia-holidays';

export type PrototypeSlot = {
  iso: string;
  label: string;
  available: boolean;
};

export type DayAgendaStatus = 'closed' | 'full' | 'available';

/** Hash estable para simular agenda sin backend */
function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number) {
  let t = seed;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/** Mañana · Tarde · Noche */
const BASE_SLOTS = [
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '12:00',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
  '16:30',
  '17:00',
  '17:30',
  '18:00',
  '19:00',
  '19:30',
  '20:00',
  '20:30',
] as const;

function buildIso(dateKey: string, time: string): string {
  return new Date(`${dateKey}T${time}:00`).toISOString();
}

export function getPrototypeSlots(params: {
  dateKey: string;
  barberId?: string;
  serviceDurationMinutes?: number;
}): PrototypeSlot[] {
  const seed = hashSeed(`${params.barberId ?? 'team'}|${params.dateKey}`);
  const rand = mulberry32(seed);
  const forceFull = rand() < 0.12; // ~12% de días sin agenda
  const duration = params.serviceDurationMinutes ?? 30;
  const step = duration >= 60 ? 2 : 1;

  return BASE_SLOTS.filter((_, index) => index % step === 0).map((time) => {
    if (forceFull) {
      return {
        iso: buildIso(params.dateKey, time),
        label: time,
        available: false,
      };
    }

    const roll = rand();
    const hour = Number(time.slice(0, 2));
    const peak = hour === 10 || hour === 11 || hour === 16 || hour === 17 || hour === 19;
    const busyChance = peak ? 0.5 : 0.3;
    const available = roll > busyChance;

    return {
      iso: buildIso(params.dateKey, time),
      label: time,
      available,
    };
  });
}

export function getDayAgendaStatus(params: {
  date: Date;
  holidayMap: Map<string, string>;
  barberId?: string;
}): DayAgendaStatus {
  if (isClosedDay(params.date, params.holidayMap)) return 'closed';

  const slots = getPrototypeSlots({
    dateKey: toDateKey(params.date),
    barberId: params.barberId,
  });
  const free = slots.filter((s) => s.available).length;
  return free === 0 ? 'full' : 'available';
}

export function startOfDay(date = new Date()): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}
