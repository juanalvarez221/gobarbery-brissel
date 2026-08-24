/**
 * Iconografía de servicios GoBarbery — glifos de barbería reconocibles.
 * viewBox 24×24, stroke monolinear, pensados para 28–40px.
 */

export const SERVICE_ICON_STROKE = 1.5;

export type ServiceGlyphName =
  | 'beard'
  | 'scissors'
  | 'clippers'
  | 'cut-beard'
  | 'cut-facial'
  | 'full-ritual'
  | 'tweezers'
  | 'nasal-wax'
  | 'facial-mask';

export function ServiceGlyphPaths({ name }: { name: ServiceGlyphName }) {
  switch (name) {
    /** Barba — perfil de barba + bigote */
    case 'beard':
      return (
        <>
          <path
            d="M7 10.5c0-.8.4-1.6 1.1-2 .7-.4 1.6-.4 2.3 0L12 9.5l1.6-1c.7-.4 1.6-.4 2.3 0 .7.4 1.1 1.2 1.1 2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6.5 11.5c0 4.2 2.4 7.5 5.5 7.5s5.5-3.3 5.5-7.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M9.5 15.5c.8 1.2 1.7 1.8 2.5 1.8s1.7-.6 2.5-1.8" strokeLinecap="round" />
        </>
      );

    /** Corte — tijeras de barbero abiertas */
    case 'scissors':
      return (
        <>
          <circle cx="6.5" cy="6.5" r="2.2" />
          <circle cx="6.5" cy="17.5" r="2.2" />
          <path d="M8.3 8.3l9.2 9.2" strokeLinecap="round" />
          <path d="M8.3 15.7l9.2-9.2" strokeLinecap="round" />
          <path d="M17.5 6.5l2-2M17.5 17.5l2 2" strokeLinecap="round" opacity="0.45" />
          <circle cx="12" cy="12" r="1.1" />
        </>
      );

    /** Máquina / clipper — lectura clara de corte profesional */
    case 'clippers':
      return (
        <>
          <path
            d="M8 8.5h8a1.5 1.5 0 0 1 1.5 1.5v7A2.5 2.5 0 0 1 15 19.5H9A2.5 2.5 0 0 1 6.5 17V10A1.5 1.5 0 0 1 8 8.5z"
            strokeLinejoin="round"
          />
          <path d="M9 11.5h6M9 14.5h6M9 17h4" strokeLinecap="round" opacity="0.5" />
          <path d="M9.5 8.5V5.5M12 8.5V4.5M14.5 8.5V5.5" strokeLinecap="round" />
        </>
      );

    /** Corte y barba — máquina + barba */
    case 'cut-beard':
      return (
        <>
          <path
            d="M5.5 6h5.5a1 1 0 0 1 1 1v5.5A1.8 1.8 0 0 1 10.2 14.3H7.3A1.8 1.8 0 0 1 5.5 12.5V7a1 1 0 0 1 1-1z"
            strokeLinejoin="round"
          />
          <path d="M7.2 6V4M9 6V3.5M10.8 6V4" strokeLinecap="round" />
          <path d="M7 9h3.5M7 11h2.5" strokeLinecap="round" opacity="0.45" />
          <path
            d="M13.5 12.5c0 3.2 1.8 5.5 4 5.5s4-2.3 4-5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M15.2 15.8c.6.9 1.4 1.3 2.3 1.3s1.7-.4 2.3-1.3" strokeLinecap="round" />
        </>
      );

    /** Corte + facial — tijera + toalla caliente */
    case 'cut-facial':
      return (
        <>
          <circle cx="7" cy="7" r="1.8" />
          <circle cx="7" cy="14.5" r="1.8" />
          <path d="M8.4 8.4l5.2 5.2" strokeLinecap="round" />
          <path d="M8.4 13.1l5.2-5.2" strokeLinecap="round" />
          <circle cx="11.2" cy="10.75" r="0.85" />
          <path
            d="M14.5 15.5c1.2-1.6 2.6-2.4 4-2.4s2.8.8 4 2.4"
            strokeLinecap="round"
          />
          <path d="M15 15.5h7" strokeLinecap="round" />
          <path d="M16 17.2c.9.9 1.9 1.3 3 1.3s2.1-.4 3-1.3" strokeLinecap="round" opacity="0.5" />
        </>
      );

    /** Ritual completo — poste de barbero (paquete premium) */
    case 'full-ritual':
      return (
        <>
          <path d="M10 3.5h4" strokeLinecap="round" />
          <path d="M9.5 5h5l1.2 14.5h-7.4L9.5 5z" strokeLinejoin="round" />
          <path d="M10.2 8.2l4.6 2.2M10.2 12.2l4.6 2.2M10.2 16.2l3.2 1.5" strokeLinecap="round" opacity="0.55" />
          <path d="M8.5 20.5h7" strokeLinecap="round" />
        </>
      );

    /** Depilación cejas — pinza profesional */
    case 'tweezers':
      return (
        <>
          <path
            d="M10.2 20.5L11.6 9.2 9.2 4.5M13.8 20.5L12.4 9.2 14.8 4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M9.2 4.5h1.3M13.5 4.5h1.3" strokeLinecap="round" />
          <path d="M11.2 13.5h1.6" strokeLinecap="round" opacity="0.45" />
          <path d="M8 7.5c1.2-1.4 2.6-2 4-1.5" strokeLinecap="round" opacity="0.35" />
        </>
      );

    /** Depilación cera nasal — aplicador + nariz */
    case 'nasal-wax':
      return (
        <>
          <path
            d="M10 4.5c0 2.2-.5 4.8-1.5 6.8-.8 1.6-.4 3.6 1.2 4.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 4.5c0 2.2.5 4.8 1.5 6.8.8 1.6.4 3.6-1.2 4.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M9.8 12h4.4" strokeLinecap="round" opacity="0.4" />
          <path d="M18.5 6.5v7.5" strokeLinecap="round" />
          <path d="M17.2 6.5h2.6" strokeLinecap="round" />
          <circle cx="18.5" cy="16.2" r="1.6" />
        </>
      );

    /** Exfoliación y mascarilla — rostro con mascarilla */
    case 'facial-mask':
      return (
        <>
          <path
            d="M12 3.8c-3.6 0-6.2 2.4-6.2 5.8 0 4.2 2.4 7.6 6.2 9.6 3.8-2 6.2-5.4 6.2-9.6 0-3.4-2.6-5.8-6.2-5.8z"
            strokeLinejoin="round"
          />
          <path d="M8.8 10.2h6.4" strokeLinecap="round" />
          <path d="M9.4 13h5.2" strokeLinecap="round" opacity="0.55" />
          <path d="M10.2 15.5c.7.7 1.5 1.1 1.8 1.1s1.1-.4 1.8-1.1" strokeLinecap="round" opacity="0.45" />
        </>
      );

    default:
      return null;
  }
}
