# Home Page Override — Brissel Joyería

> **PROJECT:** Brissel Joyería  
> **PAGE:** `/` (marketing home)  
> **Generated:** 2026-06-12 (curated from UI UX Pro Max + Brand Override)  
> **Master:** `design-system/brissel/MASTER.md` — prevalece en conflictos salvo reglas explícitas aquí.

> ⚠️ Este override **complementa** el MASTER. No usar salida cruda del motor en `research/engine-output.md`.

---

## Objetivo

Presentar Brissel como joyería de autor con dos caminos claros:

1. **Explorar catálogo** (compra de piezas existentes).
2. **Cotizar metal** (venta / oferta Brissel con precios de mercado en COP).

Sin inventar productos, certificaciones ni datos comerciales no presentes en código.

---

## Acción principal

| Prioridad | Acción | Destino | Estilo |
|-----------|--------|---------|--------|
| Primaria | Ver catálogo (comprar) | `/catalogo` | `btn-secondary` (outline platino) |
| Secundaria | Cotizar tus joyas (Brissel compra oro) | `/cotizar` | `btn-primary` (champagne, **único** en hero) |

En mobile, ambos CTAs full-width apilados; primario champagne abajo si el cotizador es el foco de campaña, o invertir según brief — por defecto: catálogo primero en copy, champagne reservado a un solo CTA visible.

---

## Estructura confirmada (código actual)

Orden alineado al producto real (`apps/brissel/src/app/(marketing)/page.tsx`):

| # | Sección | Componente | Función |
|---|---------|------------|---------|
| 1 | Hero | `Hero` | Propuesta + CTAs |
| 2 | Selección destacada | `FeaturedCollections` | Carrusel de productos featured |
| 3 | Por qué comprar | `WhyBuyWithUs` | Confianza / motivos reales |
| 4 | CTA catálogo | `HomeCatalogCta` | Ir a `/catalogo` |
| 5 | CTA cotizar / compra oro | `HomeSellCta` | Ir a `/cotizar` (Brissel compra joyas) |

No inventar productos, certificaciones ni reseñas. El estimador de metal vive en `/cotizar`, no en el home. Sin sección “Sobre Brissel” / Brand Story en el home.

---

## Hero

- **Layout:** exactamente **un viewport** (`h-svh` + `w-full` + `overflow-hidden`). El video llena solo esa sección; al hacer scroll deja de verse y se pausa.
- **Header sobre hero (home, scroll ≈ 0):** fondo transparente, sin borde; scrim superior en el hero garantiza contraste AA de nav.
- **Header al hacer scroll / otras páginas:** `bg-graphite-950/92` + `backdrop-blur` ≤ 8px + borde sutil (MASTER).
- **Fondo:** video `/brand/fondo-banner-brissel.mp4` (`object-cover object-center`, 100% ancho/alto de la sección) + scrims grafito. Fallback: mineral texture.
- **Video:** muted, loop, `playsInline`; **pausar / no montar** con `prefers-reduced-motion`; **pausar** fuera del viewport (IntersectionObserver).
- **Responsive:** misma cobertura full-bleed en 375–1440; copy más compacto en mobile para caber en `100svh`.
- **Marca:** logo PNG transparente en header (izquierda); no wordmark textual.
- **Titular:** Playfair Display Black, `text-display-lg`, máx. 2 líneas.
- **Subtítulo:** Montserrat Light, pearl, máx. 42rem.
- **CTAs:** máximo 2; champagne ×1.
- **Evitar:** video `fixed`/`sticky`, altura mayor a un viewport, glassmorphism excesivo, parallax, badges.

---

## Jerarquía tipográfica (home)

| Elemento | Token | Font |
|----------|-------|------|
| H1 hero | `text-display-lg` + `font-black` | Playfair 900 |
| H2 sección | `text-heading-lg` / display sizes + `font-black` | Playfair 900 |
| Body / subtítulo | `text-body-md`/`lg` + `font-light` | Montserrat 300 |
| Labels nav/CTA | `text-label` + Medium | Montserrat 500 |
| Precio cotizador | `text-data` + Medium | Montserrat 500 |

Playfair **no** en párrafos del cotizador ni labels de formulario.

---

## Sección: Por qué comprar (`WhyBuyWithUs`)

- Tríptico visual (foto real + overlay) con poco texto.
- Cada panel: número, icono SVG, título corto, una línea.
- Fotos de producto/macro del propio catálogo — no stock inventado.
- Reveal al scroll; hover solo opacidad/borde/línea.

---

## Sección: CTA catálogo (`HomeCatalogCta`)

- Split: copy + atajos a categorías | tríptico fotográfico real.
- `btn-secondary` → `/catalogo`. Sin champagne.

---

## Sección: CTA cotizar / compra (`HomeSellCta`)

- Split invertido: foto macro | copy + pasos Metal → Peso → Oferta.
- Deja claro que **Brissel compra** joyas/oro.
- `btn-primary` (champagne) → `/cotizar`.

---

## Sección: Featured Collections

- **Carrusel** horizontal (snap) debajo del hero; flechas prev/next; CTA “Ver catálogo”.
- Tarjetas producto: ratio imagen 4:5, borde sutil, sin radius; **mostrar imagen** del producto.
- Mostrar solo productos reales (DB o `FALLBACK_PRODUCTS`); no inventar piezas.
- Si no hay foto real aún, usar asset en `/products/[slug].jpg` (estudio grafito).

---

## Cotizador (fuera del home)

El `GoldEstimator` **no** se monta en el home. Vive en `/cotizar`.  
Evitar copy vacío tipo “Cotizador inteligente / Valor en tiempo real / Precisión matemática…”.

---

## Sección: Brand Story

> **No montar** `BrandStory` en el home. Evitar el bloque “Nuestra casa / Sobre Brissel” con copy genérico de “lujo atemporal”.

---

## Conversión

- Métrica principal: click → `/catalogo` o inicio flujo `/cotizar`.
- Sin urgency falsa (“últimas plazas”, countdown).
- Sin formulario de captura en hero (patrón webinar rechazado).
- Contacto: enlace a `/contacto`, no modal intrusivo.

---

## Fotografía (home)

- Macro metal/piedra, luz lateral cálida.
- Fondos grafito/piedra; coherencia con logo.
- Placeholder: bloque `--brissel-graphite-700` + label Montserrat, sin imagen stock inventada de producto.

---

## Movimiento (home)

| Tipo | Duración | Regla |
|------|----------|-------|
| Feedback hover | 120–180ms | Borde/opacidad |
| UI (tabs, accordion) | 180–280ms | Una transición |
| Editorial reveal | 300–500ms | **Una por sección** |
| Cotizador update precio | 180ms | Opacity crossfade, no pulse |

`prefers-reduced-motion`: estático (sin video de fondo). Sin parallax, shimmer, partículas.

---

## Mobile (375px)

- Padding horizontal 16px; secciones 48px verticales.
- Hero: titular `clamp(1.75rem, 8vw, 2.5rem)`.
- Cotizador apilado; inputs 16px min para evitar zoom iOS.
- Sticky header no oculta ancla `#cotizador`.

---

## Accesibilidad (home)

- Un `h1` en hero; `h2` por sección.
- CTAs con texto descriptivo (no solo “Ver más”).
- Cotizador: labels visibles, errores `aria-live="polite"`.
- Contraste según tabla en MASTER (Brand Override).
- Logo PNG: `alt="Brissel Joyería"`.

---

## Elementos prohibidos en home

- Patrón Webinar Registration
- Scroll storytelling multi-capa con colores por capítulo
- CTA verde `#22C55E` o paleta “dark tech” del motor
- Liquid Glass / glassmorphism
- Certificados, badges o reseñas inventadas
- Productos no presentes en catálogo/seed
- WhatsApp flotante (no existe en código)
- Black + gold genérico, gradientes morados, partículas

---

## Referencia motor

Consulta home ejecutada 2026-06-12. Salida cruda archivada en `design-system/brissel/research/engine-output.md`.
