/** Catálogo oficial del equipo — fuente única para seed y UI fallback */
export type BusinessBarber = {
  name: string;
  slug: string;
  bio: string;
  tagline: string;
  specialties: string[];
  photoUrl: string;
  order: number;
};

export const BUSINESS_BARBERS: BusinessBarber[] = [
  {
    name: 'Emanuel',
    slug: 'emanuel',
    bio: 'Detallista por naturaleza. En cada servicio busca simetría, limpieza y un acabado impecable. Trabaja con calma y precisión para que salgas con la mejor versión de tu estilo.',
    tagline: 'Simetría y acabados impecables.',
    specialties: ['Corte', 'Barba'],
    photoUrl: '/barbers/emanuel.png',
    order: 1,
  },
  {
    name: 'Juan Ochoa',
    slug: 'juan-ochoa',
    bio: 'Combina técnica actual con criterio sólido en cada pasada. Escucha, aconseja y ejecuta sin apuros. En la silla se nota su compromiso con un resultado limpio y bien terminado.',
    tagline: 'Técnica actual, resultado limpio.',
    specialties: ['Corte', 'Estilo'],
    photoUrl: '/barbers/juan-ochoa.png',
    order: 2,
  },
  {
    name: 'Luis Cárdenas',
    slug: 'luis-cardenas',
    bio: 'Barbero de equipo con trayectoria y presencia profesional. Cuida el orden, la higiene y la experiencia completa del servicio. Cada cliente recibe atención dedicada de principio a fin.',
    tagline: 'Experiencia completa, de principio a fin.',
    specialties: ['Combo', 'Asesoría'],
    photoUrl: '/barbers/luis-cardenas.png',
    order: 3,
  },
  {
    name: 'Santiago Bedoya',
    slug: 'santiago-bedoya',
    bio: 'Precisión en barba, contornos y acabados finales. Paciente, meticuloso y enfocado en el detalle que marca la diferencia. Su prioridad es que te vayas satisfecho y con un look pulido.',
    tagline: 'Barba y contornos de precisión.',
    specialties: ['Barba', 'Perfilado'],
    photoUrl: '/barbers/santiago-bedoya.png',
    order: 4,
  },
];

/** Texto corto para tarjetas de marketing */
export function resolveBarberTagline(slug: string, dbBio?: string | null): string {
  const fromCatalog = BUSINESS_BARBERS.find((b) => b.slug === slug);
  if (fromCatalog?.tagline) return fromCatalog.tagline;
  if (dbBio?.trim()) {
    const first = dbBio.split(/[.!?]/)[0]?.trim();
    if (first && first.length <= 72) return `${first}.`;
  }
  return 'Barbero profesional GoBarbery.';
}

/** Texto de perfil: prioriza catálogo si la BD tiene bio corta o vacía */
export function resolveBarberBio(slug: string, dbBio?: string | null): string {
  const fromCatalog = BUSINESS_BARBERS.find((b) => b.slug === slug)?.bio;
  if (!dbBio?.trim()) return fromCatalog ?? '';
  if (dbBio.length < 80 && fromCatalog) return fromCatalog;
  return dbBio;
}

export function resolveBarberSpecialties(slug: string): string[] {
  return BUSINESS_BARBERS.find((b) => b.slug === slug)?.specialties ?? [];
}

export function resolveBarberPhoto(slug: string, dbPhotoUrl?: string | null): string | null {
  const fromCatalog = BUSINESS_BARBERS.find((b) => b.slug === slug)?.photoUrl;
  if (!dbPhotoUrl?.trim()) return fromCatalog ?? null;
  return dbPhotoUrl;
}
