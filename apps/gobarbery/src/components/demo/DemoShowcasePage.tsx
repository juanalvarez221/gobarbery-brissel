'use client';

import Link from 'next/link';
import { useState } from 'react';
import { trpc } from '@/lib/trpc/client';

export function DemoShowcasePage() {
  const { data: config } = trpc.demo.config.useQuery();
  const sendDemo = trpc.demo.sendWhatsAppDemo.useMutation();
  const [result, setResult] = useState<string>('');

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-3xl px-6 py-16">
        <p className="font-mono text-xs uppercase tracking-widest text-gold mb-4">
          Modo demostración
        </p>
        <h1 className="font-display text-5xl text-gradient-gold mb-4">
          {config?.businessName ?? 'GoBarbery'}
        </h1>
        <p className="text-muted mb-12 max-w-xl">
          Así funciona el producto para tu cliente. Todo el branding y WhatsApp se cambian solo
          con variables de entorno — sin tocar código.
        </p>

        <div className="grid gap-6 mb-12">
          {[
            {
              step: '1',
              title: 'Cliente agenda cita',
              desc: 'Flujo de 4 pasos en /agendar',
              href: '/agendar',
            },
            {
              step: '2',
              title: 'WhatsApp automático',
              desc: 'Confirmación, recordatorios y cancelaciones',
              href: null,
            },
            {
              step: '3',
              title: 'Gestión de citas',
              desc: 'El cliente consulta en /mis-citas con su teléfono',
              href: '/mis-citas',
            },
            {
              step: '4',
              title: 'Panel admin',
              desc: 'Barberos, servicios, citas del día',
              href: '/admin/dashboard',
            },
          ].map((item) => (
            <div key={item.step} className="flex gap-6 border border-border p-6">
              <span className="font-mono text-2xl text-gold">{item.step}</span>
              <div>
                <h3 className="font-heading text-xl">{item.title}</h3>
                <p className="text-muted text-sm mt-1">{item.desc}</p>
                {item.href && (
                  <Link href={item.href} className="text-gold text-sm mt-2 inline-block hover:underline">
                    Probar →
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        <section className="border border-border p-6 mb-8 text-sm">
          <p className="text-gold font-mono text-xs uppercase tracking-widest mb-3">
            Un solo paso en Meta (2 minutos)
          </p>
          <ol className="list-decimal list-inside space-y-2 text-muted">
            <li>
              Abre{' '}
              <a
                href="https://developers.facebook.com/apps/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold underline"
              >
                developers.facebook.com
              </a>{' '}
              → app <strong className="text-foreground">GoBarbery</strong> → WhatsApp → API Setup
            </li>
            <li>
              En &quot;Send and receive messages&quot; → campo <strong className="text-foreground">To</strong>{' '}
              → selecciona <strong className="text-foreground">Manage phone number list</strong>
            </li>
            <li>
              Agrega tu número: <strong className="text-foreground">+57 3156841671</strong>
            </li>
            <li>Vuelve aquí y pulsa &quot;Enviar demo WhatsApp&quot;</li>
          </ol>
          <p className="text-xs text-muted mt-4">
            Al vender el proyecto, el comprador usa su propio número y token — solo cambia .env
          </p>
        </section>

        <section className="border border-gold/30 p-8 mb-8">
          <h2 className="font-heading text-2xl mb-2">Prueba WhatsApp en tu celular</h2>
          <p className="text-muted text-sm mb-6">
            Enviaremos un mensaje de demo a{' '}
            <strong className="text-foreground">{config?.demoTestRecipient ?? '+573156841671'}</strong>
            {config?.demoMode && (
              <span className="block mt-2 text-xs">
                Modo demo activo — usa el número de prueba Meta (el comprador cambia esto en .env)
              </span>
            )}
          </p>
          <button
            type="button"
            disabled={sendDemo.isPending || !config?.whatsappConfigured}
            onClick={async () => {
              setResult('');
              try {
                const res = await sendDemo.mutateAsync({ clientName: 'Juan' });
                const lines = [
                  res.simulated ? '⚡ Modo simulado (preview del mensaje real)' : '',
                  res.metaSetupRequired ?? '',
                  ...res.steps.map((s) => {
                    let line = `${s.ok ? '✅' : '❌'} ${s.step}`;
                    if (s.messageId) line += ` (${s.messageId.slice(0, 12)}…)`;
                    if (s.error) line += `\n   ${s.error}`;
                    if (s.preview) line += `\n\n--- Preview WhatsApp ---\n${s.preview}`;
                    return line;
                  }),
                ].filter(Boolean);
                setResult(lines.join('\n\n'));
              } catch (e) {
                setResult(`❌ ${(e as Error).message}`);
              }
            }}
            className="border border-gold px-8 py-3 text-sm uppercase tracking-widest text-gold hover:bg-gold hover:text-black disabled:opacity-50 transition-colors"
          >
            {sendDemo.isPending ? 'Enviando...' : 'Enviar demo WhatsApp'}
          </button>
          {!config?.whatsappConfigured && (
            <p className="text-red-400 text-sm mt-4">WhatsApp no configurado en .env.local</p>
          )}
        </section>

        {result && (
          <pre className="border border-border p-4 text-xs text-muted whitespace-pre-wrap mb-8">
            {result}
          </pre>
        )}

        <section className="border border-border/50 p-6 text-sm text-muted">
          <p className="text-gold font-mono text-xs uppercase tracking-widest mb-3">
            Al vender el proyecto
          </p>
          <p>
            El comprador edita <code className="text-foreground">.env.local</code> con su token Meta,
            Phone Number ID, nombre del negocio y desactiva{' '}
            <code className="text-foreground">WHATSAPP_DEMO_MODE=false</code>. Ver{' '}
            <code className="text-foreground">.env.client.example</code>.
          </p>
        </section>

        <div className="mt-8 flex gap-4">
          <Link href="/" className="text-muted hover:text-gold text-sm">
            ← Inicio
          </Link>
          <Link href="/agendar" className="text-gold text-sm hover:underline">
            Agendar cita demo →
          </Link>
        </div>
      </div>
    </div>
  );
}
