'use client';

import gsap from 'gsap';
import { useEffect, useRef } from 'react';

type Props = {
  onComplete?: () => void;
};

/**
 * Full-viewport success moment after booking confirm.
 * GSAP timeline: backdrop → ring → draw check → title → soft settle → handoff.
 */
export function BookingSuccessCelebration({ onComplete }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finish = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      onCompleteRef.current?.();
    };

    const ctx = gsap.context(() => {
      const backdrop = root.querySelector<HTMLElement>('[data-success-backdrop]');
      const glow = root.querySelector<HTMLElement>('[data-success-glow]');
      const ringOuter = root.querySelector<SVGCircleElement>('[data-success-ring-outer]');
      const ringInner = root.querySelector<SVGCircleElement>('[data-success-ring-inner]');
      const check = root.querySelector<SVGPathElement>('[data-success-check]');
      const title = root.querySelector<HTMLElement>('[data-success-title]');
      const subtitle = root.querySelector<HTMLElement>('[data-success-subtitle]');
      const sparks = gsap.utils.toArray<HTMLElement>(root.querySelectorAll('[data-success-spark]'));

      if (reduceMotion) {
        gsap.set([backdrop, glow, title, subtitle], { opacity: 1, clearProps: 'transform' });
        gsap.set([ringOuter, ringInner], { opacity: 1, strokeDashoffset: 0 });
        gsap.set(check, { opacity: 1, strokeDashoffset: 0 });
        gsap.set(sparks, { opacity: 0 });
        gsap.delayedCall(1.4, finish);
        return;
      }

      const checkLength = check?.getTotalLength() ?? 72;
      const ringOuterLen = ringOuter ? 2 * Math.PI * Number(ringOuter.getAttribute('r') || 46) : 290;
      const ringInnerLen = ringInner ? 2 * Math.PI * Number(ringInner.getAttribute('r') || 38) : 240;

      gsap.set(backdrop, { opacity: 0 });
      gsap.set(glow, { opacity: 0, scale: 0.55 });
      gsap.set(ringOuter, {
        opacity: 0.9,
        strokeDasharray: ringOuterLen,
        strokeDashoffset: ringOuterLen,
        transformOrigin: '50% 50%',
        rotation: -90,
      });
      gsap.set(ringInner, {
        opacity: 0.55,
        strokeDasharray: ringInnerLen,
        strokeDashoffset: ringInnerLen,
        transformOrigin: '50% 50%',
        rotation: 90,
      });
      gsap.set(check, {
        opacity: 1,
        strokeDasharray: checkLength,
        strokeDashoffset: checkLength,
      });
      gsap.set(title, { opacity: 0, y: 28, letterSpacing: '0.28em' });
      gsap.set(subtitle, { opacity: 0, y: 14 });
      gsap.set(sparks, {
        opacity: 0,
        scale: 0.2,
        x: 0,
        y: 0,
      });

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: finish,
      });

      tl.to(backdrop, { opacity: 1, duration: 0.45, ease: 'power2.out' })
        .to(glow, { opacity: 0.85, scale: 1, duration: 0.7, ease: 'power2.out' }, '-=0.2')
        .to(
          ringOuter,
          { strokeDashoffset: 0, duration: 0.85, ease: 'power3.inOut' },
          '-=0.45',
        )
        .to(
          ringInner,
          { strokeDashoffset: 0, duration: 0.7, ease: 'power3.inOut' },
          '-=0.7',
        )
        .to(check, { strokeDashoffset: 0, duration: 0.55, ease: 'power2.out' }, '-=0.25')
        .to(
          sparks,
          {
            opacity: 1,
            scale: 1,
            duration: 0.45,
            stagger: 0.035,
            ease: 'power2.out',
            x: (i) => {
              const angle = (i / sparks.length) * Math.PI * 2;
              return Math.cos(angle) * gsap.utils.random(52, 88);
            },
            y: (i) => {
              const angle = (i / sparks.length) * Math.PI * 2;
              return Math.sin(angle) * gsap.utils.random(52, 88);
            },
          },
          '-=0.35',
        )
        .to(
          sparks,
          {
            opacity: 0,
            scale: 0.4,
            duration: 0.55,
            stagger: 0.02,
            ease: 'power1.in',
          },
          '-=0.05',
        )
        .to(
          title,
          {
            opacity: 1,
            y: 0,
            letterSpacing: '0.14em',
            duration: 0.65,
            ease: 'power3.out',
          },
          '-=0.55',
        )
        .to(
          subtitle,
          { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' },
          '-=0.35',
        )
        .to(
          glow,
          {
            scale: 1.08,
            opacity: 0.55,
            duration: 1.1,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: 1,
          },
          '-=0.2',
        )
        .to({}, { duration: 0.55 });
    }, root);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      ctx.revert();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[80] flex items-center justify-center"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <div
        data-success-backdrop
        className="absolute inset-0 bg-[#070708]/[0.92] backdrop-blur-md"
        aria-hidden
      />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center px-6 text-center">
        <div className="relative flex h-36 w-36 items-center justify-center sm:h-40 sm:w-40">
          <div
            data-success-glow
            className="pointer-events-none absolute inset-[-18%] rounded-full bg-[radial-gradient(circle,rgba(196,196,204,0.28)_0%,rgba(196,196,204,0.08)_42%,transparent_70%)]"
            aria-hidden
          />

          {Array.from({ length: 10 }).map((_, i) => (
            <span
              key={i}
              data-success-spark
              className="pointer-events-none absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-platinum-light/90 shadow-[0_0_10px_rgba(220,220,228,0.55)]"
              aria-hidden
            />
          ))}

          <svg
            viewBox="0 0 100 100"
            className="relative h-full w-full"
            fill="none"
            aria-hidden
          >
            <circle
              data-success-ring-outer
              cx="50"
              cy="50"
              r="46"
              stroke="rgba(196,196,204,0.55)"
              strokeWidth="1.25"
            />
            <circle
              data-success-ring-inner
              cx="50"
              cy="50"
              r="38"
              stroke="rgba(232,232,236,0.9)"
              strokeWidth="1.75"
            />
            <path
              data-success-check
              d="M30 51.5 L43.5 65 L71 36"
              stroke="rgba(245,245,247,0.98)"
              strokeWidth="3.25"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
          </svg>
        </div>

        <p
          data-success-title
          className="mt-8 font-heading text-3xl uppercase tracking-[0.14em] text-foreground sm:text-4xl"
        >
          Cita confirmada
        </p>
        <p
          data-success-subtitle
          className="mt-3 text-sm text-muted"
        >
          Todo listo. Te llevamos a Mis citas…
        </p>
      </div>
    </div>
  );
}
