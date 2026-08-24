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

/** Todo el equipo está capacitado en corte, barba, combo y tratamientos. */
export const TEAM_TRAINING_NOTE =
  'Todo el equipo está capacitado en cada servicio. Elige con quien te sientas más a gusto.';

export const BUSINESS_BARBERS: BusinessBarber[] = [
  {
    name: 'Emanuel',
    slug: 'emanuel',
    bio: 'Atiende con calma y precisión. Cuida la simetría y la limpieza en cada visita para que salgas cómodo, con un acabado claro y bien definido.',
    tagline: 'Calma, escucha y detalle en cada visita.',
    specialties: [],
    photoUrl: '/barbers/emanuel.png',
    order: 1,
  },
  {
    name: 'Juan Ochoa',
    slug: 'juan-ochoa',
    bio: 'Une técnica actual con un trato cercano. Escucha tus ideas y trabaja con cuidado para dejar un resultado limpio, ordenado y a tu medida.',
    tagline: 'Trato cercano y resultado limpio.',
    specialties: [],
    photoUrl: '/barbers/juan-ochoa.png',
    order: 2,
  },
  {
    name: 'Luis Cárdenas',
    slug: 'luis-cardenas',
    bio: 'Ofrece un servicio profesional y amable. Cuida el orden, la higiene y tu comodidad para que cada visita se sienta completa de principio a fin.',
    tagline: 'Atención dedicada de principio a fin.',
    specialties: [],
    photoUrl: '/barbers/luis-cardenas.png',
    order: 3,
  },
  {
    name: 'Santiago Bedoya',
    slug: 'santiago-bedoya',
    bio: 'Trabaja con paciencia y buen detalle. Se concentra en que te sientas a gusto y salgas satisfecho, con un look pulido y una conversación amable.',
    tagline: 'Cercanía, detalle y acabado pulido.',
    specialties: [],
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
  return 'Profesional del equipo GoBarbery.';
}

/** Texto de perfil: el catálogo es la fuente canónica de tono y equidad */
export function resolveBarberBio(slug: string, dbBio?: string | null): string {
  const fromCatalog = BUSINESS_BARBERS.find((b) => b.slug === slug)?.bio;
  if (fromCatalog) return fromCatalog;
  return dbBio?.trim() ?? '';
}

export function resolveBarberSpecialties(slug: string): string[] {
  return BUSINESS_BARBERS.find((b) => b.slug === slug)?.specialties ?? [];
}

export function resolveBarberPhoto(slug: string, dbPhotoUrl?: string | null): string | null {
  const fromCatalog = BUSINESS_BARBERS.find((b) => b.slug === slug)?.photoUrl;
  if (!dbPhotoUrl?.trim()) return fromCatalog ?? null;
  return dbPhotoUrl;
}
