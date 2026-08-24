import { BrandSeparator } from '@/components/shared/BrandSeparator';

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeader({ eyebrow, title, description }: Props) {
  return (
    <header className="section-editorial">
      <p className="ui-label text-champagne/90">{eyebrow}</p>
      <h2 className="font-display mt-4 text-2xl font-black sm:text-3xl md:text-4xl">{title}</h2>
      {description && (
        <p className="mx-auto mt-4 max-w-2xl font-body text-sm font-light leading-relaxed text-pearl-muted sm:text-base">
          {description}
        </p>
      )}
      <BrandSeparator className="mt-8" />
    </header>
  );
}
