/** Curvas y variantes — animaciones elegantes, contenido siempre visible */
export const MOTION_EASE = [0.16, 1, 0.3, 1] as const;
export const MOTION_EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const fadeUp = {
  hidden: { opacity: 1, y: 12 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, delay, ease: MOTION_EASE },
  }),
};

export const fadeIn = {
  hidden: { opacity: 1 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: { duration: 0.6, delay, ease: MOTION_EASE },
  }),
};

export const scaleIn = {
  hidden: { opacity: 1, scale: 0.98 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, delay, ease: MOTION_EASE },
  }),
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

export const staggerItem = {
  hidden: { opacity: 1, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: MOTION_EASE },
  },
};

export const viewportOnce = {
  once: true,
  amount: 0.15,
  margin: '0px 0px -32px 0px',
} as const;
