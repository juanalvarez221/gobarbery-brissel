# Brissel Joyería — Dirección Visual

Documento de referencia para la reconstrucción controlada.  
**Fuente de verdad:** `design-system/brissel/MASTER.md`  
**Override home:** `design-system/brissel/pages/home.md`  
**Evidencia motor (no implementar):** `design-system/brissel/research/engine-output.md`

---

## Logo — análisis visual (archivo real)

| Campo | Valor |
|-------|-------|
| **Ruta física** | `apps/brissel/public/brand/brissel-logo.png` |
| **URL pública** | `/brand/brissel-logo.png` |
| **Recuperación** | `git checkout stash@{0}^3 -- apps/brissel/public/brand/brissel-logo.png` |
| **Formato** | PNG válido, RGB, 887×887 px, 774 081 bytes |
| **Apertura** | Verificada con PIL (`Image.verify()`) |

### Observaciones visuales

| Aspecto | Observación |
|---------|-------------|
| Fondo | Grafito/pizarra con textura mineral (vetas, grano, rayas). ≈ `#30373F` |
| Colores | Marfil cálido ≈ `#E2DDDA` sobre fondo frío oscuro |
| Contraste | Alto; ≈ 8.94:1 en muestra logo |
| Textura | Piedra natural, artesanal |
| “BRISSEL” | Serif alto contraste, caps, eje horizontal dominante |
| “JOYERIA” | Sans caps menor, líneas horizontales a los lados |
| Símbolo superior | Solar: semicírculo, punto, rayos, línea separadora |
| Ornamento inferior | Cuadrifolio con cuatro puntos |
| Proporción | Stack vertical centrado en canvas cuadrado |
| Marca | Refinada, artesanal, contemporánea, serena |
| Fondo oscuro | Uso nativo |
| Fondo claro | Versión no provista — no invertir |
| Clear space | ≥ altura del símbolo solar |
| Tamaño mínimo | 120 px ancho (mobile header) |

---

## Funcionalidades confirmadas

Auditoría sobre `apps/brissel/` @ `rebuild/brissel-v2` (2026-06-12).

| Funcionalidad | Estado | Evidencia |
|---------------|--------|-----------|
| Catálogo `/catalogo` | **Existe y funciona** | `catalogo/page.tsx`, tRPC `products`, `ProductCard` |
| Detalle producto `[slug]` | **Existe y funciona** | `catalogo/[slug]/page.tsx`, add to cart |
| Anillos (categoría) | **Existe** | `FALLBACK_PRODUCTS`, schema `rings` |
| Collares (categoría) | **Existe** | `FALLBACK_PRODUCTS`, schema `necklaces` |
| Oro (cotizador) | **Existe y funciona** | `MetalSelector` gold_10k–24k, `quoter.service` |
| Plata | **Existe y funciona** | silver_925, silver_999, silver_800 |
| Platino | **Existe y funciona** | platinum_950, platinum_900 |
| Cotizador home | **Existe y funciona** | `GoldEstimator`, API metals |
| Flujo `/cotizar` | **Existe y funciona** | landing → detalles → resultado |
| Venta / oferta Brissel | **Existe y funciona** | `brisselOfferCOP`, `QuoteResult` |
| Compra (catálogo) | **Existe parcialmente** | add to cart OK; pago no integrado |
| Carrito | **Existe y funciona** | `cart-store`, `/carrito`, `CartBadge` |
| Checkout | **Existe parcialmente** | UI + form; Stripe pendiente (texto en código) |
| Personalización | **Existe parcialmente** | Copy en `/contacto`; sin flujo dedicado |
| Contacto | **Existe parcialmente** | Formulario UI; envío no confirmado backend |
| Nosotros | **Existe** | `nosotros/page.tsx` |
| Brand story home | **Existe** | `BrandStory` component |
| Featured collections | **Existe** | `FeaturedCollections` + fallback/DB |
| WhatsApp | **No existe** | Sin componente ni enlace en código |
| Autenticación | **No confirmado** | `next-auth` en package.json; sin rutas/auth UI |
| Pagos Stripe | **No existe** | Checkout dice “próximamente” |

---

## Contradicciones auditadas (motor vs canónico)

| Regla problemática | Archivo | Por qué no corresponde | Regla correcta |
|--------------------|---------|------------------------|----------------|
| Webinar Registration | `research/engine-output.md` (Run 1) | Brissel es joyería, no webinar | Storytelling + Feature-Rich (`MASTER.md`) |
| Liquid Glass | engine Run 1 | Contradice logo mineral sólido | Editorial Grid + textura estática |
| Fondo `#FAFAF9` | engine Run 1 | Logo es oscuro; marca grafito | Graphite 950 `#121820` |
| CTA `#CA8A04` gold | engine Run 1 | Dorado genérico prohibido | Champagne `#BFA877` ≤ 5% |
| Botones radius 8px | engine Run 1 | Forma recta de marca | radius 0 |
| Glass modal blur | engine Run 1 | Glassmorphism prohibido | Overlay sólido rgba |
| Montserrat body | engine Run 1–2 | Menos legible/cálida en UI | Manrope |
| Scroll 5 chapters + colores | engine Run 2 home | No coincide con secciones reales | Hero → Featured → Cotizador → Story |
| Page type Checkout | engine Run 2 home | Página es `/` marketing | Home override curado |
| CTA green `#22C55E` | engine Run 2 | SaaS/tech, no joyería | Champagne o outline platino |
| Metric pulse / certificates | engine Run 2 | No existen en producto | Transparencia cotizador |
| “Light mode checklist” | engine Run 1 | Tema oscuro editorial | Contraste sobre graphite |
| `/brand/` ruta ambigua | MASTER v1 | App en monorepo | `/brand/brissel-logo.png` vía `apps/brissel/public/` |
| Compra y venta implícita total | MASTER v1 previo | Checkout sin pago | Compra parcial; venta vía cotizador |

---

## Paleta final (canónica)

Ver tabla completa y contrastes en `design-system/brissel/MASTER.md` § BRAND OVERRIDE.

## Tipografía

**Cormorant Garamond + Manrope** — ver MASTER.

## Rutas documentación

| Documento | Ruta |
|-----------|------|
| MASTER canónico | `design-system/brissel/MASTER.md` |
| Home override | `design-system/brissel/pages/home.md` |
| Motor (evidencia) | `design-system/brissel/research/engine-output.md` |
| Regla Cursor | `.cursor/rules/brissel-ui-ux.mdc` |

---

## Estado

**Fase 2 completada.** Logo recuperado y analizado. MASTER corregido. Sin cambios en componentes, páginas, CSS global ni Tailwind de `apps/brissel/` (excepto asset logo en `public/`).
