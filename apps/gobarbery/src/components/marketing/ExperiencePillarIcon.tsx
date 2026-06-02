import { BarberIconFrame } from '@/components/shared/BarberIconFrame';
import type { BarberShopIconName } from '@/lib/barber-icons';

export const PILLAR_META: Record<
  string,
  { icon: BarberShopIconName; index: string }
> = {
  'Imagen y estilo': { icon: 'mirror', index: '01' },
  'Experiencia única': { icon: 'chair', index: '02' },
  'Calidad de vida': { icon: 'hot-towel', index: '03' },
};

export function ExperiencePillarIcon({
  icon,
}: {
  icon: BarberShopIconName;
}) {
  return <BarberIconFrame name={icon} size="md" />;
}
