'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';
import { formatCurrency } from '@repo/utils';
import { BRISSel_EASE, DURATION, registerGsapPlugins } from '@/lib/gsap/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  shortDescription?: string | null;
  images?: { url: string; alt?: string | null }[] | null;
};

export function ProductCard({ product }: { product: Product; index?: number }) {
  const image = product.images?.[0];
  const reducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLAnchorElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      const card = cardRef.current;
      const imageWrap = imageRef.current;
      if (!card || !imageWrap || reducedMotion) return;

      const onEnter = () => {
        gsap.to(imageWrap, {
          scale: 1.04,
          duration: DURATION.ui,
          ease: BRISSel_EASE,
          overwrite: 'auto',
        });
      };
      const onLeave = () => {
        gsap.to(imageWrap, {
          scale: 1,
          duration: DURATION.feedback,
          ease: BRISSel_EASE,
          overwrite: 'auto',
        });
      };

      card.addEventListener('mouseenter', onEnter);
      card.addEventListener('mouseleave', onLeave);
      card.addEventListener('focus', onEnter);
      card.addEventListener('blur', onLeave);

      return () => {
        card.removeEventListener('mouseenter', onEnter);
        card.removeEventListener('mouseleave', onLeave);
        card.removeEventListener('focus', onEnter);
        card.removeEventListener('blur', onLeave);
      };
    },
    { scope: cardRef, dependencies: [reducedMotion] },
  );

  return (
    <Link
      ref={cardRef}
      data-product-card
      href={`/catalogo/${product.slug}`}
      className="group block border border-[var(--brissel-border-subtle)] bg-graphite-800 transition-[border-color] duration-ui ease-editorial hover:border-[var(--brissel-border-strong)]"
    >
      <div
        ref={imageRef}
        className="relative aspect-square overflow-hidden bg-graphite-900 will-change-transform"
      >
        {image?.url ? (
          <Image
            src={image.url}
            alt={image.alt || product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 240px"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-mineral-texture" aria-hidden />
        )}
      </div>
      <div className="p-3 sm:p-3.5">
        <h3 className="font-display text-[0.95rem] font-black leading-snug text-ivory sm:text-base">
          {product.name}
        </h3>
        {product.shortDescription ? (
          <p className="mt-1 line-clamp-2 font-body text-[0.7rem] font-light leading-relaxed text-pearl">
            {product.shortDescription}
          </p>
        ) : null}
        <p className="price-display mt-2 text-xs text-champagne sm:text-sm">
          {product.price > 0
            ? formatCurrency(product.price, 'es-CO', 'COP')
            : 'Consultar precio'}
        </p>
      </div>
    </Link>
  );
}
