import type { PremiumIconId } from '@/lib/booking-premium';

const paths: Record<PremiumIconId, string> = {
  silence: 'M12 5v14M8 9v6M16 9v6M4 11v2M20 11v2',
  chat: 'M5 6h14v9H9l-4 3V6z',
  mentor: 'M12 4a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM6 20v-1a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v1',
  slow: 'M12 7v5l3 2M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z',
  balanced: 'M4 12h16M12 4v16',
  express: 'M5 12h10M13 8l4 4-4 4',
  'hot-towel': 'M7 8h10v10H7zM9 5h6M8 12h8',
  'cold-compress': 'M8 7h8v10H8zM12 4v3M10 17h4',
  scalp: 'M8 10c0-2.2 1.8-4 4-4s4 1.8 4 4M7 14c1.5 2 8.5 2 10 0M9 18h6',
  blade: 'M6 16l10-10 2 2-10 10H6v-2zM14 6l2 2',
  cologne: 'M10 4h4v2h-4zM9 6h6v14H9z',
  oil: 'M12 4c0 0-4 5-4 8a4 4 0 0 0 8 0c0-3-4-8-4-8z',
  matte: 'M6 8h12v10H6zM9 5h6M8 12h8M8 15h5',
  clean: 'M5 12l4 4L19 6',
  jazz: 'M9 18V7l10-2v11M9 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM19 16a2 2 0 1 1-4 0 2 2 0 0 1 4 0z',
  lofi: 'M4 10h2v6H4zM9 7h2v9H9zM14 9h2v7h-2zM19 5h2v11h-2z',
  rock: 'M12 4l2 5h5l-4 3 2 5-5-3-5 3 2-5-4-3h5z',
  latin: 'M12 5v14M8 9c2 1 6 1 8 0M8 13c2 1 6 1 8 0',
  mute: 'M11 6v12l-4-3H4V9h3l4-3zM16 10l4 4M20 10l-4 4',
  neutral: 'M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16z',
  citrus: 'M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16zM12 4v16M4 12h16',
  sandal: 'M8 18c0-4 2-8 4-12 2 4 4 8 4 12H8z',
  leather: 'M7 7h10v12H7zM9 4h6v3H9z',
  mint: 'M12 20c0-6 4-8 4-12a4 4 0 0 0-8 0c0 4 4 6 4 12z',
  'warm-light': 'M12 4v2M12 18v2M4 12H6M18 12h2M7 7l1.5 1.5M15.5 15.5 17 17M17 7l-1.5 1.5M7 17l1.5-1.5M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8z',
  'studio-light': 'M8 4h8v2H8zM10 6v4M14 6v4M7 10h10v8H7z',
  cinema: 'M4 8h16v10H4zM8 5l2 3M14 5l2 3M7 12h2M11 12h2M15 12h2',
};

export function PremiumOptionIcon({
  id,
  className,
}: {
  id: PremiumIconId;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
      <path
        d={paths[id]}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
