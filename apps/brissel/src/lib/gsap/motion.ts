import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** Brissel editorial easing — approximates cubic-bezier(0.22, 1, 0.36, 1) */
export const BRISSel_EASE = 'power2.out';

export const DURATION = {
  feedback: 0.15,
  ui: 0.22,
  editorial: 0.45,
  editorialSlow: 0.55,
  hero: 0.65,
} as const;

export const REVEAL_OFFSET = {
  y: 22,
  x: 18,
} as const;

let pluginsRegistered = false;

export function registerGsapPlugins(): void {
  if (pluginsRegistered || typeof window === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);
  pluginsRegistered = true;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function setRevealVisible(targets: gsap.TweenTarget): void {
  gsap.set(targets, { opacity: 1, x: 0, y: 0, scale: 1, clearProps: 'transform' });
}

export type RevealVariant = 'fade-up' | 'fade-down' | 'fade-in' | 'fade-left' | 'fade-right' | 'scale-in';

export function revealFrom(variant: RevealVariant): gsap.TweenVars {
  switch (variant) {
    case 'fade-down':
      return { opacity: 0, y: -REVEAL_OFFSET.y };
    case 'fade-left':
      return { opacity: 0, x: -REVEAL_OFFSET.x };
    case 'fade-right':
      return { opacity: 0, x: REVEAL_OFFSET.x };
    case 'scale-in':
      return { opacity: 0, scale: 1.03 };
    case 'fade-in':
      return { opacity: 0 };
    case 'fade-up':
    default:
      return { opacity: 0, y: REVEAL_OFFSET.y };
  }
}

export function refreshScrollTriggers(): void {
  if (typeof window === 'undefined') return;
  ScrollTrigger.refresh();
}
