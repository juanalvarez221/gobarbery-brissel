import Link from 'next/link';
import { cn } from '@/lib/utils';

type GoldButtonProps = {
  href?: string;
  children: React.ReactNode;
  className?: string;
  variant?: 'solid' | 'outline';
  type?: 'button' | 'submit';
  form?: string;
  disabled?: boolean;
  onClick?: () => void;
};

export function GoldButton({
  href,
  children,
  className,
  variant = 'solid',
  type = 'button',
  form,
  disabled,
  onClick,
}: GoldButtonProps) {
  const styles = cn(
    variant === 'solid' ? 'btn-gold' : 'btn-gold-outline',
    disabled && 'pointer-events-none opacity-50',
    className,
  );

  if (href && !disabled) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  if (href && disabled) {
    return (
      <span className={styles} aria-disabled="true">
        {children}
      </span>
    );
  }

  return (
    <button type={type} form={form} className={styles} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
