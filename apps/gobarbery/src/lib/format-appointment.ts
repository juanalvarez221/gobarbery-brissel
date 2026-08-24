function capitalize(text: string) {
  if (!text) return text;
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Ejemplo: Jueves 17 de octubre del 2026 */
export function formatClearAppointmentDate(iso: string): string {
  const date = new Date(iso);
  const weekday = capitalize(date.toLocaleDateString('es-CO', { weekday: 'long' }));
  const day = date.getDate();
  const month = date.toLocaleDateString('es-CO', { month: 'long' });
  const year = date.getFullYear();
  return `${weekday} ${day} de ${month} del ${year}`;
}

export function formatClearAppointmentTime(iso: string): string {
  return new Date(iso).toLocaleTimeString('es-CO', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}
