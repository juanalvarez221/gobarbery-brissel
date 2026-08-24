'use client';

import Link from 'next/link';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useEffect, useRef } from 'react';
import { BRISSel_EASE, DURATION, registerGsapPlugins, setRevealVisible } from '@/lib/gsap/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const HERO_VIDEO_SRC = '/brand/fondo-banner-brissel.mp4';

export function Hero() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    if (reducedMotion) {
      video.pause();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => {
            /* Autoplay blocked — muted + playsInline covers most browsers */
          });
          return;
        }
        video.pause();
      },
      { threshold: 0.15, rootMargin: '0px' },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [reducedMotion]);

  useGSAP(
    () => {
      registerGsapPlugins();
      const root = contentRef.current;
      if (!root) return;

      const lines = root.querySelectorAll('[data-hero-line]');
      const rule = root.querySelector('[data-hero-rule]');
      const body = root.querySelector('[data-hero-body]');
      const ctas = root.querySelectorAll('[data-hero-cta]');
      const video = videoRef.current;

      if (reducedMotion) {
        setRevealVisible([...lines, rule, body, ...ctas].filter(Boolean));
        if (video) gsap.set(video, { opacity: 1 });
        return;
      }

      gsap.set(lines, { opacity: 0, y: 32 });
      gsap.set(rule, { scaleX: 0, transformOrigin: 'left center' });
      gsap.set(body, { opacity: 0, y: 18 });
      gsap.set(ctas, { opacity: 0, y: 14 });
      if (video) gsap.set(video, { opacity: 0 });

      const tl = gsap.timeline({ defaults: { ease: BRISSel_EASE } });

      if (video) {
        tl.to(video, { opacity: 1, duration: DURATION.editorialSlow }, 0);
      }

      tl.to(lines, {
        opacity: 1,
        y: 0,
        duration: DURATION.hero,
        stagger: 0.14,
      }, video ? 0.08 : 0)
        .to(rule, { scaleX: 1, duration: 0.42 }, '-=0.35')
        .to(body, { opacity: 1, y: 0, duration: DURATION.editorial }, '-=0.28')
        .to(ctas, { opacity: 1, y: 0, duration: DURATION.ui, stagger: 0.09 }, '-=0.22');
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative -mt-16 h-svh w-full overflow-hidden bg-graphite-900 text-ivory sm:-mt-[4.5rem]"
    >
      <div className="absolute inset-0 h-full w-full bg-mineral-texture" aria-hidden />

      {!reducedMotion ? (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover object-center"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
          tabIndex={-1}
        >
          <source src={HERO_VIDEO_SRC} type="video/mp4" />
        </video>
      ) : null}

      <div aria-hidden className="pointer-events-none absolute inset-0 bg-graphite-950/55" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-graphite-950/90 via-graphite-950/50 to-transparent sm:h-44"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-graphite-950/92 via-graphite-950/70 to-graphite-950/35 sm:via-graphite-950/60 sm:to-graphite-950/25"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-graphite-950 via-graphite-950/70 to-transparent sm:h-40"
      />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-wide items-center px-4 pb-10 pt-24 sm:px-6 sm:pb-14 sm:pt-28 lg:px-8 lg:pb-16 lg:pt-32">
        <div ref={contentRef} className="max-w-xl">
          <h1
            id="hero-heading"
            className="font-display max-w-[11em] text-display-xl font-black leading-[1.06] tracking-[-0.02em] text-ivory"
          >
            <span data-hero-line className="block">
              La joya que buscas.
            </span>
            <span data-hero-line className="block">
              El oro que te compramos.
            </span>
          </h1>

          <div
            data-hero-rule
            aria-hidden
            className="mt-7 h-px w-12 bg-platinum/55 sm:mt-8"
          />

          <p
            data-hero-body
            className="mt-7 max-w-md font-body text-body-md font-light leading-relaxed text-pearl sm:mt-8 sm:text-body-lg"
          >
            Elige una pieza del catálogo o cotiza tus joyas con referencia de mercado en pesos
            colombianos. En Brissel también compramos oro.
          </p>

          <div className="mt-8 flex w-full max-w-md flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center">
            <Link data-hero-cta href="/catalogo" className="btn-secondary w-full sm:w-auto">
              Ver catálogo
            </Link>
            <Link data-hero-cta href="/cotizar" className="btn-primary w-full sm:w-auto">
              Cotizar tus joyas
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
