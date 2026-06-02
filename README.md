# GoBarbery + Brissel Joyería

Monorepo profesional con dos aplicaciones Next.js 14 independientes y paquetes compartidos.

## Estructura

```
apps/gobarbery   → Barbería premium + agendamiento (puerto 3000)
apps/brissel     → Joyería + ecommerce + cotizador (puerto 3001)
packages/ui      → Design system compartido
packages/utils   → Utilidades (formato, slugify, metales)
packages/types   → Tipos TypeScript compartidos
infra/           → Docker Compose (PostgreSQL local)
```

## Requisitos

- Node.js 22+
- pnpm 9+ (`corepack enable` o `npm i -g pnpm`)
- Docker (opcional, para PostgreSQL local)

## Inicio rápido

```bash
# Instalar dependencias
pnpm install

# Base de datos local
docker compose -f infra/docker-compose.yml up -d

# Variables de entorno
cp apps/gobarbery/.env.example apps/gobarbery/.env.local
cp apps/brissel/.env.example apps/brissel/.env.local

# Esquema y datos de prueba
pnpm --filter gobarbery db:push
pnpm --filter gobarbery db:seed
pnpm --filter brissel db:push
pnpm --filter brissel db:seed

# Desarrollo (ambas apps)
pnpm dev
```

- **GoBarbery:** http://localhost:3000
- **Brissel:** http://localhost:3001

## Stack

| Capa | Tecnología |
|------|------------|
| Monorepo | pnpm + Turborepo |
| Frontend | Next.js 14 App Router, Tailwind, Framer Motion |
| API | tRPC + Zod |
| DB | PostgreSQL + Drizzle ORM |
| Auth | NextAuth.js v5 (pendiente configuración) |

## Roadmap implementado

### GoBarbery ✅ Fase 1
- [x] Setup Next.js + Tailwind + tRPC + Drizzle
- [x] Esquema de base de datos
- [x] Landing marketing + flujo de agendamiento (UI)
- [x] Routers tRPC: barberos, servicios
- [ ] NextAuth, WhatsApp, Stripe, slots reales

### Brissel ✅ Fase 1
- [x] Setup Next.js + Tailwind + tRPC + Drizzle
- [x] Esquema de base de datos
- [x] Cotizador con fórmula + API metales (caché 15 min)
- [x] Catálogo ecommerce (UI)
- [ ] OpenAI Vision, Stripe checkout, carrito Zustand

## Scripts

| Comando | Descripción |
|---------|-------------|
| `pnpm dev` | Ambas apps en desarrollo |
| `pnpm build` | Build de producción |
| `pnpm lint` | Lint en todo el monorepo |
| `pnpm --filter gobarbery db:push` | Aplicar esquema GoBarbery |
| `pnpm --filter brissel db:push` | Aplicar esquema Brissel |

## Variables de entorno

Ver `apps/gobarbery/.env.example` y `apps/brissel/.env.example` para la lista completa.
