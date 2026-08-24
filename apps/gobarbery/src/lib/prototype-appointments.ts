/** Offline / preview appointments when the DB is unavailable. */

const STORAGE_KEY = 'gobarbery.prototype-appointments.v1';

export type PrototypeAppointmentRecord = {
  id: string;
  clientName: string;
  clientPhone: string;
  clientEmail?: string;
  serviceName: string;
  servicePrice: number;
  serviceDuration: number;
  barberName: string;
  scheduledAt: string;
  endsAt: string;
  notes?: string;
  status: 'confirmed' | 'cancelled';
  createdAt: string;
};

export type PrototypeAppointmentRow = {
  appointment: {
    id: string;
    status: string | null;
    scheduledAt: Date;
    endsAt: Date;
    notes?: string | null;
  };
  serviceName: string | null;
  serviceDuration?: number | null;
  barberName: string | null;
  servicePrice: number | null;
};

function isBrowser() {
  return typeof window !== 'undefined';
}

function readAll(): PrototypeAppointmentRecord[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as PrototypeAppointmentRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeAll(rows: PrototypeAppointmentRecord[]) {
  if (!isBrowser()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(rows));
}

/** True when catalog came from offline/empty-DB fallback (not a real UUID). */
export function isPreviewCatalogId(id?: string | null): boolean {
  if (!id) return true;
  if (id.startsWith('fallback-') || id.startsWith('proto-')) return true;
  return !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    id,
  );
}

export function isPrototypeAppointmentId(id: string): boolean {
  return id.startsWith('proto-');
}

export function savePrototypeAppointment(input: {
  clientName: string;
  clientPhone: string;
  clientEmail?: string;
  serviceName: string;
  servicePrice: number;
  serviceDuration: number;
  barberName: string;
  scheduledAt: string | Date;
  notes?: string;
}): PrototypeAppointmentRecord {
  const scheduledAt = new Date(input.scheduledAt);
  const endsAt = new Date(scheduledAt.getTime() + input.serviceDuration * 60_000);
  const record: PrototypeAppointmentRecord = {
    id: `proto-${crypto.randomUUID()}`,
    clientName: input.clientName,
    clientPhone: input.clientPhone,
    clientEmail: input.clientEmail,
    serviceName: input.serviceName,
    servicePrice: input.servicePrice,
    serviceDuration: input.serviceDuration,
    barberName: input.barberName,
    scheduledAt: scheduledAt.toISOString(),
    endsAt: endsAt.toISOString(),
    notes: input.notes,
    status: 'confirmed',
    createdAt: new Date().toISOString(),
  };

  const next = [record, ...readAll().filter((row) => row.id !== record.id)];
  writeAll(next);
  return record;
}

export function cancelPrototypeAppointment(id: string): boolean {
  const rows = readAll();
  const index = rows.findIndex((row) => row.id === id);
  if (index < 0) return false;
  rows[index] = { ...rows[index], status: 'cancelled' };
  writeAll(rows);
  return true;
}

export function listPrototypeAppointmentsByPhone(phone: string): PrototypeAppointmentRow[] {
  const normalized = phone.trim();
  return readAll()
    .filter((row) => row.clientPhone === normalized)
    .map((row) => ({
      appointment: {
        id: row.id,
        status: row.status,
        scheduledAt: new Date(row.scheduledAt),
        endsAt: new Date(row.endsAt),
        notes: row.notes ?? null,
      },
      serviceName: row.serviceName,
      serviceDuration: row.serviceDuration,
      barberName: row.barberName,
      servicePrice: row.servicePrice,
    }))
    .sort(
      (a, b) =>
        new Date(b.appointment.scheduledAt).getTime() -
        new Date(a.appointment.scheduledAt).getTime(),
    );
}

export function mergeAppointmentRows<T extends { appointment: { id: string; scheduledAt: Date } }>(
  remote: readonly T[] | undefined,
  local: readonly T[],
): T[] {
  const byId = new Map<string, T>();
  for (const row of remote ?? []) byId.set(row.appointment.id, row);
  for (const row of local) byId.set(row.appointment.id, row);
  return [...byId.values()].sort(
    (a, b) =>
      new Date(b.appointment.scheduledAt).getTime() -
      new Date(a.appointment.scheduledAt).getTime(),
  );
}
