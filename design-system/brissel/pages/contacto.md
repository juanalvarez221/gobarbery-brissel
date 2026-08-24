# Visítanos Page Override — Brissel Joyería

> **PAGE:** `/contacto` (nav label: **Visítanos**)  
> **Master:** `design-system/brissel/MASTER.md`

---

## Objetivo

No es un formulario de “Contacto”. Es la página de **canales y visita**:

1. WhatsApp
2. Redes sociales
3. Ubicación
4. Cómo llegar (mapa / directions)

Datos reales vía `apps/brissel/src/lib/site-contact.ts` + env `NEXT_PUBLIC_BRISSEL_*`.  
**No inventar** teléfono, handles ni dirección.

---

## Estructura

| Bloque | Contenido |
|--------|-----------|
| Header | Titular “Visítanos” + subtítulo |
| WhatsApp | CTA primario champagne → `wa.me` |
| Redes | Lista Instagram / Facebook / TikTok (si configurados) |
| Ubicación | Dirección + horario + CTA “Cómo llegar” |
| Mapa | Embed o deep-link a Maps |

---

## Fabricantes

El CTA de diseño a medida prefiere WhatsApp con mensaje armado; si no hay número, cae a `/contacto?mensaje=`.
