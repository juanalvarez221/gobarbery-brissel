'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  IconClock,
  IconDirections,
  IconFacebook,
  IconInstagram,
  IconMapPin,
  IconTikTok,
  IconWhatsApp,
} from '@/components/shared/BrisselIcons';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import {
  SITE_CONTACT,
  directionsHref,
  formattedAddress,
  hasLocation,
  hasSocials,
  hasWhatsApp,
  whatsappHref,
} from '@/lib/site-contact';
import { cn } from '@repo/utils';

const ease = [0.22, 1, 0.36, 1] as const;

function VisitContent() {
  const searchParams = useSearchParams();
  const presetMessage = searchParams.get('mensaje') ?? '';
  const reducedMotion = useReducedMotion();

  const wa = whatsappHref(
    presetMessage || 'Hola Brissel, quiero más información sobre sus piezas / cotización.',
  );
  const directions = directionsHref();
  const address = formattedAddress();
  const socials = [
    SITE_CONTACT.instagramUrl
      ? {
          id: 'instagram',
          label: 'Instagram',
          handle: SITE_CONTACT.instagramHandle || 'Instagram',
          href: SITE_CONTACT.instagramUrl,
          icon: IconInstagram,
        }
      : null,
    SITE_CONTACT.facebookUrl
      ? {
          id: 'facebook',
          label: 'Facebook',
          handle: SITE_CONTACT.facebookLabel || 'Facebook',
          href: SITE_CONTACT.facebookUrl,
          icon: IconFacebook,
        }
      : null,
    SITE_CONTACT.tiktokUrl
      ? {
          id: 'tiktok',
          label: 'TikTok',
          handle: SITE_CONTACT.tiktokHandle || 'TikTok',
          href: SITE_CONTACT.tiktokUrl,
          icon: IconTikTok,
        }
      : null,
  ].filter(Boolean) as {
    id: string;
    label: string;
    handle: string;
    href: string;
    icon: typeof IconInstagram;
  }[];

  return (
    <div className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-mineral-texture opacity-30" />

      <section className="relative border-b border-[var(--brissel-border-subtle)] px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-wide">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease }}
            className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end"
          >
            <div>
              <p className="ui-label text-champagne/90">Brissel Joyería</p>
              <h1 className="font-display mt-4 max-w-[12ch] text-display-lg font-black text-ivory">
                Visítanos
              </h1>
            </div>
            <p className="max-w-md font-body text-body-md font-light leading-relaxed text-pearl lg:pb-1 lg:text-body-lg">
              Redes, WhatsApp, ubicación e indicaciones de llegada. Elige el canal más conveniente
              y recibe la misma claridad del cotizador.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="relative px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto grid max-w-wide gap-4 lg:grid-cols-2 lg:gap-5">
          {/* WhatsApp */}
          <motion.article
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.4, ease }}
            className="border border-champagne/35 bg-graphite-900 p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="ui-label text-champagne/90">WhatsApp</p>
                <h2 className="font-display mt-3 text-2xl font-black text-ivory sm:text-3xl">
                  Escríbenos ahora
                </h2>
              </div>
              <IconWhatsApp className="h-7 w-7 shrink-0 text-champagne" />
            </div>
            <p className="mt-4 max-w-md font-body text-body-sm font-light leading-relaxed text-pearl sm:text-body-md">
              Consultas de catálogo, cotización de oro o pedidos a medida. Si vienes de Fabricantes,
              el mensaje llega prearmado.
            </p>
            {hasWhatsApp() && wa ? (
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center justify-center gap-2"
                >
                  <IconWhatsApp className="h-4 w-4" />
                  Abrir WhatsApp
                </a>
                {SITE_CONTACT.whatsappLabel ? (
                  <span className="font-ui text-[0.65rem] uppercase tracking-[0.16em] text-silver">
                    {SITE_CONTACT.whatsappLabel}
                  </span>
                ) : null}
              </div>
            ) : (
              <p className="mt-8 border border-[var(--brissel-border-subtle)] bg-graphite-950/60 px-4 py-3 font-body text-body-sm font-light text-pearl">
                Número de WhatsApp pendiente de configurar en el proyecto.
              </p>
            )}
          </motion.article>

          {/* Redes */}
          <motion.article
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.4, ease, delay: reducedMotion ? 0 : 0.06 }}
            className="border border-[var(--brissel-border-subtle)] bg-graphite-900/80 p-6 sm:p-8"
          >
            <p className="ui-label text-champagne/90">Redes sociales</p>
            <h2 className="font-display mt-3 text-2xl font-black text-ivory sm:text-3xl">Síguenos</h2>
            <p className="mt-4 max-w-md font-body text-body-sm font-light leading-relaxed text-pearl sm:text-body-md">
              Novedades del taller, piezas nuevas y detrás de cámaras.
            </p>

            {hasSocials() ? (
              <ul className="mt-8 space-y-0 border border-[var(--brissel-border-subtle)]">
                {socials.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <li
                      key={social.id}
                      className={cn(
                        index > 0 && 'border-t border-[var(--brissel-border-subtle)]',
                      )}
                    >
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex min-h-14 items-center justify-between gap-4 px-4 py-3 transition-colors duration-feedback hover:bg-graphite-800"
                      >
                        <span className="inline-flex items-center gap-3">
                          <Icon className="h-5 w-5 text-platinum/70 transition-colors duration-feedback group-hover:text-champagne" />
                          <span>
                            <span className="block font-ui text-[0.625rem] uppercase tracking-[0.16em] text-stone">
                              {social.label}
                            </span>
                            <span className="mt-0.5 block font-body text-sm font-light text-ivory">
                              {social.handle}
                            </span>
                          </span>
                        </span>
                        <span className="font-ui text-[0.625rem] uppercase tracking-[0.14em] text-pearl transition-colors duration-feedback group-hover:text-champagne">
                          Abrir →
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mt-8 border border-[var(--brissel-border-subtle)] bg-graphite-950/60 px-4 py-3 font-body text-body-sm font-light text-pearl">
                Enlaces de redes pendientes de configurar en el proyecto.
              </p>
            )}
          </motion.article>
        </div>
      </section>

      {/* Ubicación + cómo llegar */}
      <section className="relative border-t border-[var(--brissel-border-subtle)] px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-wide">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease }}
            className="grid gap-0 overflow-hidden border border-[var(--brissel-border-subtle)] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]"
          >
            <div className="bg-graphite-900 p-6 sm:p-8 lg:p-10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="ui-label text-champagne/90">Ubicación</p>
                  <h2 className="font-display mt-3 text-2xl font-black text-ivory sm:text-3xl">
                    Cómo llegar
                  </h2>
                </div>
                <IconMapPin className="h-7 w-7 shrink-0 text-platinum/70" />
              </div>

              {hasLocation() ? (
                <>
                  <address className="mt-6 not-italic">
                    {SITE_CONTACT.addressLine1 ? (
                      <p className="font-display text-xl font-black text-ivory sm:text-2xl">
                        {SITE_CONTACT.addressLine1}
                      </p>
                    ) : null}
                    {SITE_CONTACT.addressLine2 ? (
                      <p className="mt-2 font-body text-body-md font-light text-pearl">
                        {SITE_CONTACT.addressLine2}
                      </p>
                    ) : null}
                    {(SITE_CONTACT.city || SITE_CONTACT.region) && (
                      <p className="mt-2 font-body text-body-md font-light text-pearl">
                        {[SITE_CONTACT.city, SITE_CONTACT.region].filter(Boolean).join(', ')}
                      </p>
                    )}
                    {SITE_CONTACT.addressNote ? (
                      <p className="mt-3 font-body text-body-sm font-light text-stone">
                        {SITE_CONTACT.addressNote}
                      </p>
                    ) : null}
                  </address>

                  {SITE_CONTACT.hours ? (
                    <div className="mt-6 flex items-start gap-3 border-t border-[var(--brissel-border-subtle)] pt-6">
                      <IconClock className="mt-0.5 h-5 w-5 shrink-0 text-platinum/60" />
                      <div>
                        <p className="font-ui text-[0.625rem] uppercase tracking-[0.16em] text-stone">
                          Horario
                        </p>
                        <p className="mt-1 font-body text-body-md font-light text-ivory">
                          {SITE_CONTACT.hours}
                        </p>
                      </div>
                    </div>
                  ) : null}

                  {directions ? (
                    <a
                      href={directions}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary mt-8 inline-flex items-center gap-2"
                    >
                      <IconDirections className="h-4 w-4" />
                      Cómo llegar
                    </a>
                  ) : null}
                </>
              ) : (
                <p className="mt-6 border border-[var(--brissel-border-subtle)] bg-graphite-950/60 px-4 py-3 font-body text-body-sm font-light text-pearl">
                  Dirección y mapa pendientes de configurar en el proyecto.
                  {address ? ` (${address})` : null}
                </p>
              )}

              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-[var(--brissel-border-subtle)] pt-6">
                <Link
                  href="/catalogo"
                  className="font-ui text-[0.65rem] uppercase tracking-[0.16em] text-pearl transition-colors duration-feedback hover:text-ivory"
                >
                  Ver catálogo →
                </Link>
                <Link
                  href="/cotizar"
                  className="font-ui text-[0.65rem] uppercase tracking-[0.16em] text-pearl transition-colors duration-feedback hover:text-ivory"
                >
                  Cotizar joyas →
                </Link>
              </div>
            </div>

            <div className="relative min-h-[16rem] bg-graphite-950 sm:min-h-[20rem] lg:min-h-full">
              {SITE_CONTACT.mapsEmbedUrl ? (
                <iframe
                  title="Mapa de Brissel Joyería"
                  src={SITE_CONTACT.mapsEmbedUrl}
                  className="absolute inset-0 h-full w-full border-0 grayscale contrast-125"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              ) : directions ? (
                <a
                  href={directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-mineral-texture p-6 text-center transition-colors duration-feedback hover:bg-graphite-900"
                >
                  <IconDirections className="h-8 w-8 text-champagne" />
                  <span className="font-display text-xl font-black text-ivory">Abrir en Maps</span>
                  <span className="max-w-xs font-body text-body-sm font-light text-pearl">
                    Ver la ruta hacia la tienda en tu app de mapas.
                  </span>
                </a>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-mineral-texture p-6 text-center">
                  <p className="max-w-xs font-body text-body-sm font-light text-pearl">
                    El mapa aparecerá cuando configures la ubicación.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default function ContactoPage() {
  return (
    <Suspense
      fallback={<p className="p-12 font-body font-light text-pearl">Cargando…</p>}
    >
      <VisitContent />
    </Suspense>
  );
}
