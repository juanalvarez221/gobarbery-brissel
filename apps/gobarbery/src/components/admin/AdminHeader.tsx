'use client';

import { signOut, useSession } from 'next-auth/react';

export function AdminHeader({ title, description }: { title: string; description?: string }) {
  const { data: session } = useSession();

  return (
    <div className="mb-8 flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="font-heading text-2xl md:text-3xl">{title}</h1>
        {description && <p className="mt-2 text-sm leading-body text-muted">{description}</p>}
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-sm">{session?.user?.name ?? 'Admin'}</p>
          <p className="text-muted text-xs">{session?.user?.email}</p>
        </div>
        <button
          type="button"
          onClick={() => signOut({ callbackUrl: '/' })}
          className="btn-secondary px-4 py-2 text-[10px]"
        >
          Salir
        </button>
      </div>
    </div>
  );
}
