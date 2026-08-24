# Logo — notas de implementación (Fase 3)

## Archivo fuente

- **Original (intacto):** `apps/brissel/public/brand/brissel-logo.png` (887×887, ~774 KB)
- **URL:** `/brand/brissel-logo.png`

## Uso en interfaz

| Contexto | Implementación |
|----------|----------------|
| Header | Wordmark textual **BRISSEL** (Cormorant Garamond) — identificación accesible, **no** sustituto oficial del logo |
| Hero / footer marca | PNG completo sobre `--brissel-logo-surface` (`#30373F`) |
| Optimización | `next/image` con `sizes` responsivos; el PNG original no se modifica |

## Pendiente de marca

- **Versión horizontal oficial** del logo para header compacto — no recortar el wordmark del PNG cuadrado.
- **Versión para fondos claros** — no provista; no invertir colores del PNG actual.

## Fotografía de producto

No hay imágenes de producto adecuadas en `apps/brissel/public/` (solo logo). El hero usa composición editorial con logo + textura mineral. Documentar cuando exista fotografía profesional de piezas.
