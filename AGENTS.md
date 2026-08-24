# AGENTS.md

Guía para agentes de IA (Cursor) al trabajar en este monorepo.

## Fuente de verdad visual (UI/UX)

Para **GoBarbery** (`apps/gobarbery`), el diseño se rige por **UI UX Pro Max**:

- Skill: `.cursor/skills/ui-ux-pro-max/SKILL.md`
- Motor: `py -3 .cursor/skills/ui-ux-pro-max/scripts/search.py "<consulta>" --design-system -p "GoBarbery"`
- **MASTER:** `design-system/gobarbery/MASTER.md` — la sección *Brand Override* tiene prioridad absoluta sobre cualquier paleta/tipografía genérica que sugiera el motor.
- **Overrides de página:** `design-system/gobarbery/pages/*.md` — prevalecen sobre MASTER cuando existen.

Para **Brissel Joyería** (`apps/brissel`), el diseño se rige por **UI UX Pro Max**:

- Skill: `.cursor/skills/ui-ux-pro-max/SKILL.md`
- Motor: `py -3 .cursor/skills/ui-ux-pro-max/scripts/search.py "<consulta>" --design-system -p "Brissel Joyería"`
- **MASTER (única fuente canónica):** `design-system/brissel/MASTER.md` — la sección *BRAND OVERRIDE — OBLIGATORIO* tiene prioridad absoluta. Marca: **grafito + marfil + platino** (no oro/negro genérico, no morado/neón).
- **Evidencia del motor (no implementar):** `design-system/brissel/research/engine-output.md`
- **Overrides de página:** `design-system/brissel/pages/*.md` — prevalecen sobre MASTER.
- **Logo:** `apps/brissel/public/brand/brissel-logo.png` → URL `/brand/brissel-logo.png`
- Regla de Cursor: `.cursor/rules/brissel-ui-ux.mdc`.

## Orden de prioridad

1. Override de página (`design-system/<app>/pages/[slug].md`)
2. `design-system/<app>/MASTER.md` (Brand Override primero)
3. Skill UI UX Pro Max
4. Recomendaciones genéricas del motor (solo si no contradicen 1–3)
5. `design-system/<app>/research/engine-output.md` — **solo evidencia**, nunca implementación directa

## Stack

Monorepo pnpm + Turborepo. GoBarbery: Next.js 14 (App Router), React 18, TypeScript,
Tailwind CSS 3, Framer Motion, tRPC, Drizzle ORM, NextAuth v5.

Brissel: Next.js 14, React 18, TypeScript, Tailwind CSS 3, tRPC, Drizzle, Zustand (cart).

## Restricciones de diseño (Brissel)

- Tema oscuro editorial (grafito + marfil + platino). **No** paletas claras ni morado/rosa "IA".
- Tipografía: Playfair Display Black (display) + Montserrat Light/Regular (funcional).
- Logo PNG real; iconos **SVG** consistentes; nunca emojis como iconos funcionales.
- Radios 0; hovers sin desplazar layout; transiciones 120–280ms UI.
- `prefers-reduced-motion` siempre respetado.
- No inventar productos, certificados ni funcionalidades no presentes en código.

## Flujo de trabajo

Leer skill → leer MASTER → leer override de página → auditar funcionalidades reales → implementar →
validar (`pnpm --filter brissel lint` + `build`, responsive 375/768/1024/1440).
