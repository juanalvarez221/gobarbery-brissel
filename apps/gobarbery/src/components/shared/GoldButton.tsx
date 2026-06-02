import Link from 'next/link';
import { cn } from '@/lib/utils';

type GoldButtonProps = {
  href?: string;
  children: React.ReactNode;
  className?: string;
  variant?: 'solid' | 'outline';
  type?: 'button' | 'submit';
  disabled?: boolean;
  onClick?: () => void;
};

export function GoldButton({
  href,
  children,
  className,
  variant = 'solid',
  type = 'button',
  disabled,
  onClick,
}: GoldButtonProps) {
  const styles = cn(
    variant === 'solid' ? 'btn-gold' : 'btn-gold-outline',
    disabled && 'pointer-events-none opacity-50',
    className,
  );

  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={styles} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
