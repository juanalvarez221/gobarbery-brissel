type IconProps = {
  className?: string;
};

export function IconMenu({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}

export function IconClose({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}

export function IconCart({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M3.5 4h1.2l1.1 9.2h8.6L16 6.2H6.1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path d="M8 16.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM13.5 16.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" fill="currentColor" />
    </svg>
  );
}

export function IconChevronLeft({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12.5 4.5L7 10l5.5 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}

export function IconChevronRight({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M7.5 4.5L13 10l-5.5 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}

/** Categorías del catálogo — siluetas joyería, trazo 1.4 editorial */

export function IconCatCadenas({ className }: IconProps) {
  return (
    <svg className={className} width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden xmlns="http://www.w3.org/2000/svg">
      <rect x="4.5" y="5" width="8" height="5.5" rx="2.75" stroke="currentColor" strokeWidth="1.4" />
      <rect x="15.5" y="17.5" width="8" height="5.5" rx="2.75" stroke="currentColor" strokeWidth="1.4" />
      <rect x="10" y="11.25" width="8" height="5.5" rx="2.75" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function IconCatDijes({ className }: IconProps) {
  return (
    <svg className={className} width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden xmlns="http://www.w3.org/2000/svg">
      <circle cx="14" cy="5.5" r="1.6" stroke="currentColor" strokeWidth="1.4" />
      <path d="M14 7.1v2.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
      <path
        d="M14 9.5 18.6 16.2a4.6 4.6 0 1 1-9.2 0L14 9.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="17.2" r="1.35" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function IconCatPulseras({ className }: IconProps) {
  return (
    <svg className={className} width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden xmlns="http://www.w3.org/2000/svg">
      <path
        d="M7.2 11.2c0-3.7 3-6.7 6.8-6.7s6.8 3 6.8 6.7"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
      <path
        d="M6.4 12.8c.4 5.1 3.7 9 7.6 9s7.2-3.9 7.6-9"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
      <path d="M6.6 11.5h3.2M18.2 11.5h3.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
      <circle cx="8.2" cy="11.5" r="1.1" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="19.8" cy="11.5" r="1.1" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function IconCatAnillos({ className }: IconProps) {
  return (
    <svg className={className} width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="14" cy="17.2" rx="7.2" ry="5.4" stroke="currentColor" strokeWidth="1.4" />
      <ellipse cx="14" cy="17.2" rx="4.6" ry="3.3" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
      <path
        d="M14 4.8 16.8 8.6 14 10.4 11.2 8.6 14 4.8Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M11.2 8.6h5.6" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function IconCatAretas({ className }: IconProps) {
  return (
    <svg className={className} width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden xmlns="http://www.w3.org/2000/svg">
      <path
        d="M14 5.2c-4.6 0-8.3 3.5-8.3 7.8 0 3.5 2.2 6.5 5.4 7.6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
      <path
        d="M14 5.2c4.6 0 8.3 3.5 8.3 7.8 0 3.5-2.2 6.5-5.4 7.6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
      <path d="M11.1 20.6h5.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
      <path d="M14 5.2V3.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
      <circle cx="14" cy="3.2" r="1" fill="currentColor" />
    </svg>
  );
}

export function IconCatTopos({ className }: IconProps) {
  return (
    <svg className={className} width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden xmlns="http://www.w3.org/2000/svg">
      <path
        d="M14 5.2 16.1 9.4 20.8 10.1 17.4 13.4 18.2 18.1 14 15.9 9.8 18.1 10.6 13.4 7.2 10.1 11.9 9.4 14 5.2Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M14 15.9v7.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
      <path d="M11.6 23.3h4.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
    </svg>
  );
}

export function IconCatFabricantes({ className }: IconProps) {
  return (
    <svg className={className} width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden xmlns="http://www.w3.org/2000/svg">
      <path d="M8.5 19.5 14 6.5l5.5 13" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M10.2 15.5h7.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
      <path d="M14 6.5V4.8M9.2 21.2h9.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
      <circle cx="14" cy="11.2" r="1.4" stroke="currentColor" strokeWidth="1.2" />
      <path d="M6.5 23.2h15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
    </svg>
  );
}

export function IconCatalog({ className }: IconProps) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden xmlns="http://www.w3.org/2000/svg">
      <rect x="4.5" y="3.5" width="15" height="17" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
    </svg>
  );
}

export function IconQuoteScale({ className }: IconProps) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden xmlns="http://www.w3.org/2000/svg">
      <path d="M12 3.5v3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
      <path d="M5 9.5h14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
      <path d="M8 9.5 5.5 16.5h5L8 9.5ZM16 9.5l-2.5 7h5L16 9.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M12 6.5v14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
    </svg>
  );
}

export function IconGoldBuy({ className }: IconProps) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M12 8.5v7M9.5 11.5h5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
    </svg>
  );
}

export function IconWhatsApp({ className }: IconProps) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12.04 2.5A9.45 9.45 0 0 0 2.6 11.9c0 1.67.44 3.29 1.27 4.73L2.5 21.5l5.02-1.31A9.4 9.4 0 0 0 12.04 21.4 9.45 9.45 0 0 0 21.5 11.9 9.45 9.45 0 0 0 12.04 2.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M9.2 8.8c.2-.45.4-.46.58-.47h.5c.17 0 .38 0 .57.43.2.45.68 1.66.74 1.78.06.12.1.27.02.43-.08.17-.12.27-.24.41-.12.15-.26.33-.37.44-.12.12-.24.25-.1.49.14.24.62 1.02 1.33 1.65.91.81 1.68 1.06 1.92 1.18.24.12.38.1.52-.06.14-.15.6-.7.76-.94.16-.24.32-.2.54-.12.22.08 1.4.66 1.64.78.24.12.4.18.46.28.06.1.06.58-.14 1.14-.2.56-1.16 1.1-1.6 1.17-.44.07-.85.1-2.3-.48-1.75-.7-2.86-2.48-2.95-2.6-.08-.12-.72-.96-.72-1.83 0-.87.45-1.3.62-1.48Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function IconInstagram({ className }: IconProps) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden xmlns="http://www.w3.org/2000/svg">
      <rect x="3.5" y="3.5" width="17" height="17" rx="0" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
    </svg>
  );
}

export function IconFacebook({ className }: IconProps) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden xmlns="http://www.w3.org/2000/svg">
      <path d="M14 8.5h2.5V5.8H14c-2 0-3.5 1.4-3.5 3.4v1.5H8.5V14H10.5v6.5H14V14h2.2l.5-3.3H14V9.6c0-.6.3-1.1 1-1.1Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}

export function IconTikTok({ className }: IconProps) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden xmlns="http://www.w3.org/2000/svg">
      <path
        d="M14.2 4.5c.6 2.4 2.2 3.8 4.3 4.1v2.6c-1.5-.1-2.9-.6-4.1-1.5v5.6c0 3.2-2.5 5.7-5.7 5.7S3 18.5 3 15.3s2.5-5.7 5.7-5.7c.3 0 .6 0 .9.1v2.7c-.3-.1-.6-.1-.9-.1-1.7 0-3 1.4-3 3s1.4 3 3 3 3-1.4 3-3V4.5h2.5Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconMapPin({ className }: IconProps) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 21s6.5-5.2 6.5-11A6.5 6.5 0 0 0 5.5 10C5.5 15.8 12 21 12 21Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.3" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function IconDirections({ className }: IconProps) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden xmlns="http://www.w3.org/2000/svg">
      <path d="M12 3.5 20.5 12 12 20.5 3.5 12 12 3.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M12 8v5l3 1.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" strokeLinejoin="round" />
    </svg>
  );
}

export function IconClock({ className }: IconProps) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.4" />
      <path d="M12 8v4.5l3 1.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" strokeLinejoin="round" />
    </svg>
  );
}
