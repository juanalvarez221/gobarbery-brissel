/** Iconografía lineal de barbería — trazos consistentes para toda la UI */
export const BARBER_ICON_STROKE = 1.4;

export type BarberShopIconName =
  | 'scissors'
  | 'razor'
  | 'comb'
  | 'clippers'
  | 'beard-trim'
  | 'brush'
  | 'chair'
  | 'mirror'
  | 'hot-towel'
  | 'barber-pole'
  | 'cut-beard'
  | 'eyebrows'
  | 'nasal'
  | 'facial-mask';

export function BarberShopIconPaths({ name }: { name: BarberShopIconName }) {
  switch (name) {
    case 'scissors':
      return (
        <>
          <circle cx="7.5" cy="7.5" r="2.25" />
          <circle cx="16.5" cy="16.5" r="2.25" />
          <path d="M9.2 9.2l7.6 7.6" strokeLinecap="round" />
          <path d="M5.5 5.5l2.8 2.8M18.7 18.7l-2.8-2.8" strokeLinecap="round" opacity="0.45" />
        </>
      );
    case 'razor':
      return (
        <>
          <path d="M6 8l10-2 2 10-10 2-2-10z" strokeLinejoin="round" />
          <path d="M8 10l6 6" strokeLinecap="round" />
          <path d="M5 19h6" strokeLinecap="round" opacity="0.5" />
        </>
      );
    case 'comb':
      return (
        <>
          <path d="M8 6h8v12H8z" strokeLinejoin="round" />
          <path d="M9.5 8v8M11 8v8M12.5 8v8M14 8v8M15.5 8v8" strokeLinecap="round" opacity="0.7" />
        </>
      );
    case 'clippers':
      return (
        <>
          <rect x="7" y="5" width="10" height="14" rx="2" />
          <path d="M9 9h6M9 12h6M9 15h4" strokeLinecap="round" opacity="0.55" />
          <path d="M10 5V3.5M14 5V3.5" strokeLinecap="round" />
        </>
      );
    case 'beard-trim':
      return (
        <>
          <path d="M12 7c2.5 0 4 1.5 4.5 3.5" strokeLinecap="round" />
          <path d="M7.5 11.5c0 4 2 6.5 4.5 6.5s4.5-2.5 4.5-6.5" strokeLinecap="round" />
          <path d="M10 15.5c.7 1 1.8 1.5 2 1.5s1.3-.5 2-1.5" strokeLinecap="round" />
          <path d="M16 8l2-1.5M17 10l2 .5" strokeLinecap="round" opacity="0.55" />
        </>
      );
    case 'brush':
      return (
        <>
          <path d="M12 4v5" strokeLinecap="round" />
          <ellipse cx="12" cy="14" rx="4.5" ry="5" />
          <path d="M9.5 12.5c1 1.5 2.2 2 2.5 2s1.5-.5 2.5-2" strokeLinecap="round" opacity="0.5" />
        </>
      );
    case 'chair':
      return (
        <>
          <path d="M8 18V10a4 4 0 0 1 8 0v8" strokeLinecap="round" />
          <path d="M6 18h12" strokeLinecap="round" />
          <path d="M7 18v2M17 18v2" strokeLinecap="round" />
          <path d="M10 10h4" strokeLinecap="round" opacity="0.45" />
        </>
      );
    case 'mirror':
      return (
        <>
          <circle cx="12" cy="10" r="5.5" />
          <path d="M9 10h6" strokeLinecap="round" opacity="0.35" />
          <path d="M12 15.5v4" strokeLinecap="round" />
          <path d="M9 19.5h6" strokeLinecap="round" />
        </>
      );
    case 'hot-towel':
      return (
        <>
          <path d="M5 14c2-3 4.5-4.5 7-4.5s5 1.5 7 4.5" strokeLinecap="round" />
          <path d="M6 14h12" strokeLinecap="round" />
          <path d="M7 16c1.5 1.5 3 2 5 2s3.5-.5 5-2" strokeLinecap="round" opacity="0.55" />
          <path d="M12 6v3" strokeLinecap="round" opacity="0.35" />
        </>
      );
    case 'barber-pole':
      return (
        <>
          <path d="M10 4h4l1 16h-6l1-16z" strokeLinejoin="round" />
          <path d="M10.5 7h3M10.5 11h3M10.5 15h3" strokeLinecap="round" opacity="0.45" />
          <path d="M9 20h6" strokeLinecap="round" />
        </>
      );
    case 'cut-beard':
      return (
        <>
          <circle cx="6.5" cy="6.5" r="1.8" />
          <path d="M7.8 7.8l4.2 4.2" strokeLinecap="round" />
          <path d="M14 12.5c0 3.2 1.6 5.2 3.5 5.2s3.5-2 3.5-5.2" strokeLinecap="round" />
          <path d="M15.8 15.8c.5.8 1.3 1.2 1.7 1.2s1.1-.4 1.6-1.2" strokeLinecap="round" />
          <path d="M5 5l1.8 1.8" strokeLinecap="round" opacity="0.45" />
        </>
      );
    case 'eyebrows':
      return (
        <>
          <path d="M4.5 11c2.2-2.8 4.8-3.6 7.5-2.2" strokeLinecap="round" />
          <path d="M12 8.8c2.7-1.4 5.3-.6 7.5 2.2" strokeLinecap="round" />
          <path d="M6 13.5c1.5-1.2 3.2-1.6 5-.8" strokeLinecap="round" opacity="0.45" />
          <path d="M13 12.7c1.8-.8 3.5-.4 5 .8" strokeLinecap="round" opacity="0.45" />
        </>
      );
    case 'nasal':
      return (
        <>
          <path d="M10 5.5c0 2-.4 4.5-1.2 6.5C7.8 14.5 8.5 17 10 18.5" strokeLinecap="round" />
          <path d="M14 5.5c0 2 .4 4.5 1.2 6.5.1 2.5-.6 5-2.1 6.5" strokeLinecap="round" />
          <path d="M10.2 12.5h3.6" strokeLinecap="round" opacity="0.5" />
          <circle cx="9.2" cy="16.2" r="0.9" opacity="0.55" />
          <circle cx="14.8" cy="16.2" r="0.9" opacity="0.55" />
        </>
      );
    case 'facial-mask':
      return (
        <>
          <path
            d="M7 9.5c0-2.5 2.2-4.5 5-4.5s5 2 5 4.5c0 3.5-1.5 6.5-5 8.5-3.5-2-5-5-5-8.5z"
            strokeLinejoin="round"
          />
          <path d="M9.2 11.2h5.6M9.8 13.6h4.4" strokeLinecap="round" opacity="0.5" />
          <path d="M12 5.2V4" strokeLinecap="round" opacity="0.4" />
        </>
      );
    default:
      return null;
  }
}
