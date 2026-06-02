import { cn } from '@/lib/utils';
import { resolveServiceIconType, type ServiceIconType } from '@/lib/service-icon-map';
import { BarberIconFrame } from '@/components/shared/BarberIconFrame';
import type { BarberShopIconName } from '@/lib/barber-icons';

type ServiceIconProps = {
  name: string;
  category?: string | null;
  type?: ServiceIconType;
  className?: string;
};

const SERVICE_ICON_MAP: Record<ServiceIconType, BarberShopIconName> = {
  beard: 'beard-trim',
  haircut: 'scissors',
  'cut-beard': 'clippers',
  'cut-facial': 'brush',
  ritual: 'barber-pole',
  eyebrows: 'comb',
  nose: 'razor',
  facial: 'hot-towel',
};

export function ServiceIcon({ name, category, type, className }: ServiceIconProps) {
  const resolved = type ?? resolveServiceIconType(name, category);
  const icon = SERVICE_ICON_MAP[resolved];

  return (
    <BarberIconFrame
      name={icon}
      size="sm"
      className={cn('group-hover:shadow-sharp', className)}
    />
  );
}

export { resolveServiceIconType, type ServiceIconType };
