# UI UX Pro Max — Engine Output (Evidence Only)

> ⚠️ **NO USAR COMO MASTER.** Este archivo preserva salidas crudas del motor.
> Fuente canónica de implementación: `design-system/brissel/MASTER.md`

---

## Run 1 — Global design system

**Fecha:** 2026-06-12  
**Comando:**
```powershell
py -3 ".cursor\skills\ui-ux-pro-max\scripts\search.py" "Colombian author jewelry boutique e-commerce catalog with rings necklaces gold silver platinum live metal quoter transparent buy-sell quoting cart checkout brand storytelling editorial luxury" --design-system --persist -p "Brissel Joyería"
```

**Resultado del motor (rechazado para implementación):**

| Campo | Valor motor | Estado |
|-------|-------------|--------|
| Pattern | Webinar Registration | ❌ Rechazado |
| Style | Liquid Glass | ❌ Rechazado |
| Background | `#FAFAF9` (claro) | ❌ Rechazado |
| CTA | `#CA8A04` (gold) | ❌ Rechazado |
| Typography | Cormorant / Montserrat | ⚠️ Parcial (sans → Manrope) |
| Effects | Morphing, backdrop-filter blur | ❌ Rechazado |

<details>
<summary>MASTER.md crudo (Run 1)</summary>

Ver contenido original en commit de evidencia. Resumen de reglas problemáticas:

- Fondo claro `#FAFAF9`
- CTA dorado `#CA8A04`
- Botones `border-radius: 8px`
- Tarjetas `border-radius: 12px`, lift en hover
- Modal glassmorphism con `backdrop-filter: blur`
- Patrón Webinar Registration (speaker avatar, urgency ticker)
- Estilo Liquid Glass
- Checklist “Light mode”

</details>

---

## Run 2 — Home page override

**Fecha:** 2026-06-12  
**Comando:**
```powershell
py -3 ".cursor\skills\ui-ux-pro-max\scripts\search.py" "Colombian author jewelry home page catalog gold silver platinum metal quoter buy jewelry offer COP cart featured collections brand story contact nosotros editorial dark" --design-system --persist -p "Brissel Joyería" --page "home"
```

**Resultado del motor (rechazado para implementación):**

| Campo | Valor motor | Estado |
|-------|-------------|--------|
| Pattern | Scroll-Triggered Storytelling (5 chapters) | ⚠️ Simplificado |
| Page type detectado | Checkout / Payment | ❌ Incorrecto (es home) |
| Style | Trust & Authority | ⚠️ Parcial (confianza cotizador) |
| Colors | `#0F172A` + CTA green `#22C55E` | ❌ Rechazado |
| Typography | Cormorant / Montserrat | ⚠️ Parcial |
| Effects | Metric pulse, certificate carousel | ❌ Rechazado |
| CTA | Climax CTA + mini CTAs por capítulo | ❌ Simplificado |

<details>
<summary>home.md crudo (Run 2)</summary>

```
Pattern: Scroll-Triggered Storytelling
Sections: Intro hook → Chapter 1 (problem) → Chapter 2 (journey) → Chapter 3 (solution) → Climax CTA
Color strategy: Progressive reveal. Each chapter has distinct color.
Effects: morphing transitions, parallax narrative
Page Type: Checkout / Payment  ← INCORRECTO
```

</details>

---

## Señales útiles extraídas (adoptadas en MASTER)

- Storytelling editorial con progresión clara (sin parallax ni capítulos de color distintos).
- Feature-Rich Showcase para catálogo y cotizador en home.
- Confianza y transparencia en datos del cotizador (sin badges/certificados inventados).
- Cormorant como serif display (sans corregido a Manrope).
- Mobile-first, scroll reveals contenidos (una por sección).

---

## Ubicación histórica del motor

El motor persistió inicialmente en `design-system/brissel-joyería/` (nombre slug automático).
Esa carpeta fue eliminada tras preservar evidencia aquí.
