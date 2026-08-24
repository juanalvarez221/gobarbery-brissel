# Design System Master File — Brissel Joyería

> **LOGIC:** When building a specific page, first check `design-system/brissel/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Brissel Joyería  
**Canonical path:** `design-system/brissel/MASTER.md`  
**Engine evidence (never implement directly):** `design-system/brissel/research/engine-output.md`  
**Logo asset:** `apps/brissel/public/brand/brissel-logo.png` → URL pública `/brand/brissel-logo.png` (PNG transparente, marca marfil; sin fondo negro).

---

## BRAND OVERRIDE — OBLIGATORIO

> ⚠️ **PRIORIDAD ABSOLUTA** sobre UI UX Pro Max, salidas en `research/engine-output.md`, o cualquier recomendación genérica (Liquid Glass, Black+Gold, fondos claros, Webinar Registration, SaaS, Shopify template).

### Identidad

| Principio | Expresión |
|-----------|-----------|
| Editorial | Jerarquía tipográfica, ritmo de secciones, aire generoso |
| Contemporánea | Layout actual, grid claro, sin vintage kitsch |
| Refinada | Contraste serif/sans medido, ornamentos puntuales |
| Artesanal | Textura mineral, fotografía cálida, tono humano |
| Serena | Fondos estables, movimiento contenido |
| Confiable | Cotizador transparente, copy concreto |
| **Sin estética SaaS** | No dashboards, no badges verdes, no bloques Bento |
| **Sin lujo dorado genérico** | Grafito + marfil + platino; champagne ≤ 5% UI |

### Análisis del logo real

**Archivo:** `apps/brissel/public/brand/brissel-logo.png`  
**Validación:** PNG RGBA transparente · marca marfil ≈ `#F3EDE4` · sin fondo negro embebido.

| Observación | Detalle medible / visible |
|-------------|-------------------------|
| **Fondo** | Grafito/pizarra oscuro con textura mineral (vetas, grano fino, rayas sutiles). Muestra muestreada ≈ `#30373F` |
| **Colores marca** | Wordmark e iconografía en marfil cálido ≈ `#E2DDDA` (no blanco puro) |
| **Contraste** | Alto contraste cálido-frío; logo sobre fondo ≈ **8.94:1** |
| **Textura** | Piedra natural, artesanal; no gradiente digital ni metal dorado |
| **Tipografía “BRISSEL”** | Serif de alto contraste, caps, trazos gruesos/delgados marcados. Proporción horizontal dominante |
| **“JOYERIA”** | Sans caps más pequeño, centrado, flanqueado por líneas horizontales finas |
| **Proporción** | Composición vertical centrada en canvas cuadrado; wordmark ≈ 60% ancho útil |
| **Símbolo superior** | Motivo solar: semicírculo con punto central, rayos lineales ascendentes, línea horizontal separadora |
| **Ornamento inferior** | Cuadrifolio simétrico (cuatro lóbulos) con punto en cada lóbulo |
| **Sensación** | Artesanal, refinada, contemporánea, exclusiva sin ostentación |
| **Sobre fondo oscuro** | Uso nativo (como archivo) |
| **Sobre fondo claro** | No provisto; requeriría versión oscura futura — no invertir colores |
| **Clear space** | Mínimo = altura del símbolo solar alrededor del bloque completo |
| **Tamaño mínimo digital** | 120 px ancho (header mobile); 160 px+ desktop |

No se identifica fuente exacta del logo sin evidencia tipográfica adicional.

### Paleta (validada vs logo + WCAG)

| Token | Hex | Uso | Notas logo |
|-------|-----|-----|------------|
| Graphite 950 | `#121820` | Fondo body | Más profundo que logo; contraste UI |
| Graphite 900 | `#161C24` | Hero, secciones | Carbón azulado |
| Graphite 800 | `#1C232C` | Tarjetas | Superficies elevadas |
| Logo surface | `#30373F` | Zona logo, placeholders | Muestreado del PNG |
| Ivory | `#F3EDE4` | Texto principal | Ajustado + legibilidad vs logo `#E2DDDA` |
| Pearl | `#C9C4BB` | Texto secundario | — |
| Platinum | `#D5DAE1` | Bordes activos, focus | — |
| Silver | `#ADB3BC` | Labels | — |
| Stone | `#7A828C` | Muted, placeholders | Mínimo AA sobre 950 |
| Champagne | `#BFA877` | Acento ≤ 5% UI | Solo CTA primario puntual |
| Solar | `#E8DFD0` | Micro-acento marca | Derivado del símbolo |

#### Contraste verificado (WCAG AA texto ≥ 4.5:1)

| Combinación | Ratio | Estado |
|-------------|-------|--------|
| Ivory `#F3EDE4` sobre Graphite 950 | 15.33:1 | ✅ |
| Pearl `#C9C4BB` sobre Graphite 950 | 10.28:1 | ✅ |
| Stone `#7A828C` sobre Graphite 950 | 4.59:1 | ✅ (mínimo) |
| Graphite 950 sobre Champagne `#BFA877` (btn primario) | 7.72:1 | ✅ |
| Platinum `#D5DAE1` sobre Graphite 950 (focus) | 12.70:1 | ✅ |
| Silver `#ADB3BC` sobre Graphite 900 | 8.12:1 | ✅ |
| Error `#C97070` sobre Graphite 950 | 5.13:1 | ✅ |
| Success `#8FA892` sobre Graphite 950 | 6.95:1 | ✅ |
| Ivory links hover `#FAF7F2` sobre Graphite 950 | 16.69:1 | ✅ |
| Ivory sobre Champagne (prohibido) | 1.99:1 | ❌ — usar Graphite 950 en btn primario |

**Botón secundario:** ivory sobre fondo graphite + borde platinum ✅  
**Links:** pearl default → ivory hover ✅

### Superficies marfil (ritmo editorial)

Brissel es una experiencia de **base oscura**, pero puede utilizar **superficies marfil controladas** para generar ritmo editorial en secciones de lectura.

| Regla | Detalle |
|-------|---------|
| Identidad dominante | Grafito en hero, navegación y momentos de marca |
| Marfil permitido | Secciones editoriales o de lectura (`.surface-ivory`) |
| Prohibido | Tema blanco genérico; marfil como fondo global |
| Logo | No colocar marfil detrás del PNG original si perjudica integración — usar `--brissel-logo-surface` `#30373F` |
| Contraste | Texto graphite-950 sobre ivory; verificar AA en ambos contextos |

### Tipografía

| Rol | Familia | Pesos | Uso |
|-----|---------|-------|-----|
| **Display** | Playfair Display | **900 Black** (titulares), 700 (acentos serif puntuales) | H1–H3, wordmark, nombres de producto, momentos de marca |
| **Funcional** | Montserrat | **300 Light** (body/subtítulos), **400 Regular** (inputs), **500 Medium** (nav, CTAs, labels) | Párrafos, UI, cotizador, formularios |

**Fallbacks:** `Georgia, serif` (display); `system-ui, sans-serif` (funcional).

**Google Fonts / next/font:** `Playfair_Display` 700+900 · `Montserrat` 300+400+500

| Token | Size | Line-height | Tracking | Font | Componentes |
|-------|------|-------------|----------|------|-------------|
| display-xl | clamp(2.5rem, 5vw, 4rem) | 1.05 | -0.01em | Playfair 900 | Hero home |
| display-lg | clamp(2rem, 4vw, 3rem) | 1.08 | -0.01em | Playfair 900 | Landing / hero |
| heading-lg | 1.75rem | 1.15 | -0.005em | Playfair 900 | Secciones |
| heading-md | 1.375rem | 1.2 | 0 | Playfair 900 | Subsecciones |
| body-lg | 1.0625rem | 1.7 | 0.01em | Montserrat 300 | Intro / subtítulos |
| body-md | 1rem | 1.65 | 0.01em | Montserrat 300 | Body default |
| body-sm | 0.875rem | 1.55 | 0.01em | Montserrat 300 | Metadatos |
| label | 0.6875rem | 1.4 | 0.16em | Montserrat 500 | Nav, CTAs, caps |
| data | 1.25rem | 1.3 | 0 | Montserrat 500 | Precios cotizador |

**Reglas:** Playfair **prohibido** en cotizador denso, tablas, checkout labels, formularios. Montserrat Light para lectura; Medium solo UI caps. Párrafo max-width **42rem (672px)**. Mobile display ≥ 18px efectivos.

### Forma

- **Radios:** 0 (nulos) en botones, inputs, tarjetas.
- **Bordes:** 1px `--brissel-border-subtle` / `--brissel-border-strong`.
- **Sombras:** discretas solo modales (`0 8px 24px rgba(0,0,0,0.35)`); no lift en tarjetas.
- **Prohibido:** glassmorphism, brillos artificiales, tarjetas pill, glow dorado.

### Movimiento

| Capa | Duración | Uso |
|------|----------|-----|
| Feedback | 120–180ms | Hover borde/opacidad |
| UI | 180–280ms | Tabs, acordeones, focus |
| Editorial | 300–500ms | Reveal scroll, **1 por sección** |

- Easing: `cubic-bezier(0.22, 1, 0.36, 1)`
- `prefers-reduced-motion`: estático
- **Prohibido:** shimmer, partículas, parallax, pulse infinito, morphing

### Fotografía

- Fondos grafito/piedra; macro joyas; luz lateral cálida; ratio producto 4:5.
- Sin inventar productos; placeholder neutro `--brissel-graphite-700` + texto.
- Sin saturación dorada ni stock cliché.

### Microcopy

- Claro, humano, refinado, cercano.
- Preferir hechos: metal, peso, validez cotización, COP.
- **Evitar** abuso de: “lujo”, “exclusivo”, “premium”, “experiencia única”.

---

## Producto real (código — no inventar)

Funcionalidades confirmadas en auditoría 2026-06-12 — ver `docs/BRISSEL_VISUAL_DIRECTION.md` § Funcionalidades confirmadas.

Resumen: catálogo, carrito/checkout de soporte, cotizador compra/venta metal, marketing home/contacto. Páginas principales: Inicio, Catálogo, Cotizador, Contacto. Sin WhatsApp, sin auth UI, sin personalización dedicada.

---

## Personalidad de marca

Editorial · Elegante · Sereno · Preciso · Contemporáneo · Artesanal · Humano · Confiable.

---

## Componentes

### Botones

- Primario: champagne bg, graphite-950 text, label Montserrat Medium 11px caps, padding 12px 28px, radius 0.
- Secundario: transparent, borde platinum, ivory text.
- Sin transform en hover; min-height 44px.

### Inputs

- Fondo graphite-800, borde sutil, focus platinum outline.
- Cotizador: `inputmode="decimal"` peso; labels visibles.

### Tarjetas

- Fondo graphite-800, borde 1px, hover borde fuerte, sin shadow lift.

### Navegación

- Logo: imagen PNG transparente `/brand/brissel-logo.png` (no wordmark textual).
- Header: logo a la izquierda, altura ~40–44px; graphite-950/92 + blur ≤ 8px al scroll.
- Links label 11px Montserrat Medium caps.

### Imágenes

- Producto 4:5; hero 16:9 o 4:5; lazy load; alt descriptivo.

---

## Patrón de página

**Storytelling-Driven + Feature-Rich Showcase** — override a Webinar Registration del motor.

| Página | Secciones |
|--------|-----------|
| Home | Hero → Featured → Por qué comprar → CTA catálogo → CTA cotizar (ver `pages/home.md`) |
| Visítanos (`/contacto`) | WhatsApp + redes + ubicación + cómo llegar (ver `pages/contacto.md`) |
| Catálogo | Hub de categorías → listado por colección / Fabricantes |
| Producto | Galería + meta metal/precio |
| Cotizar | Metal → peso → resultado |
| Checkout | Resumen (Stripe pendiente en código) |

---

## Estilo

**Editorial Grid / Magazine + Swiss Modernism 2.0** (controlado).  
**No:** Liquid Glass, Glassmorphism, Skeuomorphism, Black+Gold template.

---

## Efectos permitidos

Reveal scroll único · hover borde · textura mineral estática · transiciones UI 120–280ms.

---

## Anti-patrones

Liquid Glass · Gold light `#FAFAF9` · CTA `#CA8A04` / `#FFD700` · Webinar Registration · botones radius 8px+ · glassmorphism · SaaS · Shopify template · Cinzel+champagne glow · emojis iconos · copy vacío lujo · transform hover layout · 3D sin justificación · certificados inventados · productos inventados.

---

## Accesibilidad

Contraste AA · focus-visible platino · semántica · aria-live errores · touch 44px · reduced motion.

---

## Responsive

375 · 768 · 1024 · 1440 — mobile-first, sin overflow horizontal.

---

## Iconografía

SVG line 1.5px silver/platinum. Lucide/Heroicons. Símbolo solar solo en logo PNG.

---

## Pre-Delivery Checklist

- [ ] Brand Override leído primero
- [ ] Logo `/brand/brissel-logo.png` en header
- [ ] Playfair Display Black + Montserrat Light/Regular
- [ ] Champagne ≤ 5% UI
- [ ] radius 0
- [ ] Contraste AA verificado
- [ ] Funcionalidades no inventadas
- [ ] `pages/[slug].md` revisado si existe
