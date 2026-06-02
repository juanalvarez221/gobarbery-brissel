import { createDb } from './client';

export function getDb() {
  return createDb();
}

/** @deprecated Usar getDb() — alias para compatibilidad */
export const db = new Proxy({} as ReturnType<typeof getDb>, {
  get(_target, prop) {
    return Reflect.get(getDb(), prop);
  },
});
