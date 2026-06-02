import { cn } from '@/lib/utils';

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeaderProps) {
  const centered = align === 'center';

  return (
    <header className={className}>
      <p className={cn('section-eyebrow mb-3', centered && 'text-center')}>{eyebrow}</p>
      <h2 className={cn('section-title', centered && 'text-center')}>{title}</h2>
      {description && (
        <p
          className={cn(
            'mt-4 max-w-2xl text-sm leading-body text-copy sm:text-base',
            centered && 'mx-auto text-center',
          )}
        >
          {description}
        </p>
      )}
      <div
        className={cn('divider-shimmer mt-6 h-px w-16', centered ? 'mx-auto' : '')}
        aria-hidden
      />
    </header>
  );
}
