'use client';

import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { GoldButton } from '@/components/shared/GoldButton';

function SignInForm() {
  const router = useRouter();
  const params = useSearchParams();
  const callbackUrl = params.get('callbackUrl') ?? '/admin/dashboard';
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    const form = new FormData(e.currentTarget);
    const result = await signIn('credentials', {
      email: form.get('email'),
      password: form.get('password'),
      redirect: false,
    });

    if (result?.error) {
      setError('Credenciales inválidas');
      return;
    }
    router.push(callbackUrl);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <form onSubmit={handleSubmit} className="card-elegant w-full max-w-sm space-y-6 p-8">
        <div className="flex flex-col items-center gap-4 pb-2">
          <BrandLogo href="/" variant="mark-hero" imageClassName="h-14 w-14" />
          <div className="text-center">
            <h1 className="font-display text-2xl tracking-[0.08em] text-foreground">Admin</h1>
            <p className="text-muted mt-1 text-xs uppercase tracking-[0.25em]">GoBarbery</p>
          </div>
        </div>
        {error && <p className="text-sm text-red-400">{error}</p>}
        <input
          name="email"
          type="email"
          required
          placeholder="Email"
          className="w-full border border-border bg-carbon px-4 py-3 text-foreground placeholder:text-muted outline-none transition-colors focus:border-gold"
        />
        <input
          name="password"
          type="password"
          required
          placeholder="Contraseña"
          className="w-full border border-border bg-carbon px-4 py-3 text-foreground placeholder:text-muted outline-none transition-colors focus:border-gold"
        />
        <GoldButton type="submit" className="w-full">
          Entrar
        </GoldButton>
      </form>
    </div>
  );
}

export default function SignInPage() {
  return (
    <Suspense>
      <SignInForm />
    </Suspense>
  );
}
