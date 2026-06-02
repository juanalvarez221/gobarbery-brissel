'use client';

import { useEffect, useState } from 'react';
import { trpc } from '@/lib/trpc/client';

export function WhatsAppSetupPanel() {
  const { data: status } = trpc.whatsapp.status.useQuery();
  const discover = trpc.whatsapp.discover.useMutation();
  const testMessage = trpc.whatsapp.testMessage.useMutation();
  const saveConfig = trpc.whatsapp.saveConfig.useMutation();

  const [token, setToken] = useState('');
  const [phoneNumberId, setPhoneNumberId] = useState('');
  const [testPhone, setTestPhone] = useState('');
  const [result, setResult] = useState<string>('');

  useEffect(() => {
    if (status?.phoneNumberId && !phoneNumberId) {
      setPhoneNumberId(status.phoneNumberId);
    }
  }, [status?.phoneNumberId, phoneNumberId]);

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <h1 className="font-heading text-3xl mb-2">WhatsApp Meta Cloud API</h1>
        <p className="text-muted text-sm">
          Conecta tu cuenta de Meta Business. El token temporal dura ~24h; en producción usa un
          System User Token permanente.
        </p>
      </div>

      <section className="border border-border p-6 space-y-3">
        <h2 className="font-mono text-xs uppercase tracking-widest text-gold">Estado actual</h2>
        <dl className="text-sm space-y-1">
          <div className="flex justify-between">
            <dt className="text-muted">Configurado</dt>
            <dd>{status?.configured ? '✅ Sí' : '❌ No'}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">Phone Number ID</dt>
            <dd className="font-mono">{status?.phoneNumberId ?? '—'}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Webhook URL</dt>
            <dd className="font-mono text-xs text-right break-all">{status?.webhookUrl}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Verify token</dt>
            <dd className="font-mono text-xs">{status?.verifyToken ?? '—'}</dd>
          </div>
        </dl>
      </section>

      <section className="border border-border p-6 space-y-4">
        <h2 className="font-mono text-xs uppercase tracking-widest text-gold">
          Paso 1 — Conectar token
        </h2>
        <p className="text-muted text-sm">
          Meta Developers → tu app → WhatsApp → API Setup → copia el{' '}
          <strong className="text-foreground">Access Token</strong> y el{' '}
          <strong className="text-foreground">Phone number ID</strong> (número largo, no es el
          teléfono).
        </p>
        <textarea
          value={token}
          onChange={(e) => setToken(e.target.value)}
          placeholder="Pega tu WHATSAPP_ACCESS_TOKEN aquí..."
          rows={3}
          className="w-full border border-border bg-transparent px-4 py-3 font-mono text-xs outline-none focus:border-gold"
        />
        <input
          value={phoneNumberId}
          onChange={(e) => setPhoneNumberId(e.target.value)}
          placeholder="Phone Number ID (obligatorio — ej: 123456789012345)"
          required
          className="w-full border border-border bg-transparent px-4 py-3 font-mono text-sm outline-none focus:border-gold"
        />
        <button
          type="button"
          disabled={discover.isPending || token.length < 50}
          onClick={async () => {
            setResult('');
            const res = await discover.mutateAsync({
              accessToken: token.trim(),
              phoneNumberId: phoneNumberId.trim() || undefined,
            });
            const d = res.discovery;
            const lines = [
              d.userName ? `Cuenta: ${d.userName}` : '',
              d.phoneNumberId ? `Phone Number ID: ${d.phoneNumberId}` : '',
              d.displayPhoneNumber ? `Número: ${d.displayPhoneNumber}` : '',
              d.wabaId ? `WABA: ${d.wabaId}` : '',
              res.templates.length
                ? `Plantillas aprobadas: ${res.templates.map((t) => t.name).join(', ')}`
                : '',
              ...d.errors,
              '',
              'Ejecuta en terminal para guardar en .env.local:',
              `pnpm --filter gobarbery whatsapp:setup --token=TU_TOKEN --phone-id=${d.phoneNumberId ?? phoneNumberId}`,
            ].filter(Boolean);
            setResult(lines.join('\n'));
            if (d.phoneNumberId) setPhoneNumberId(d.phoneNumberId);
          }}
          className="border border-gold px-6 py-2 text-sm text-gold hover:bg-gold hover:text-black disabled:opacity-50"
        >
          {discover.isPending ? 'Verificando...' : 'Verificar conexión'}
        </button>
        <button
          type="button"
          disabled={saveConfig.isPending || token.length < 50 || !phoneNumberId}
          onClick={async () => {
            setResult('');
            try {
              const res = await saveConfig.mutateAsync({
                accessToken: token.trim(),
                phoneNumberId: phoneNumberId.trim(),
                wabaId: discover.data?.discovery.wabaId,
              });
              setResult(`✅ ${res.message}\nNúmero: ${res.displayPhoneNumber ?? '—'}`);
            } catch (e) {
              setResult(`❌ ${(e as Error).message}`);
            }
          }}
          className="border border-gold/50 px-6 py-2 text-sm text-gold hover:bg-gold/10 disabled:opacity-50 ml-2"
        >
          {saveConfig.isPending ? 'Guardando...' : 'Guardar en .env.local'}
        </button>
      </section>

      <section className="border border-border p-6 space-y-4">
        <h2 className="font-mono text-xs uppercase tracking-widest text-gold">
          Paso 2 — Enviar prueba
        </h2>
        <input
          value={testPhone}
          onChange={(e) => setTestPhone(e.target.value)}
          placeholder="+573001234567"
          className="w-full border border-border bg-transparent px-4 py-3 outline-none focus:border-gold"
        />
        <button
          type="button"
          disabled={testMessage.isPending || !token || !phoneNumberId || !testPhone}
          onClick={async () => {
            setResult('');
            try {
              const res = await testMessage.mutateAsync({
                accessToken: token.trim(),
                phoneNumberId: phoneNumberId.trim(),
                toPhone: testPhone.trim(),
              });
              setResult(`✅ Mensaje enviado. ID: ${res.messageId}\nDesde: ${res.displayPhoneNumber}`);
            } catch (e) {
              setResult(`❌ ${(e as Error).message}`);
            }
          }}
          className="border border-gold px-6 py-2 text-sm text-gold hover:bg-gold hover:text-black disabled:opacity-50"
        >
          Enviar mensaje de prueba
        </button>
      </section>

      {result && (
        <pre className="border border-border p-4 text-xs text-muted whitespace-pre-wrap overflow-x-auto">
          {result}
        </pre>
      )}

      <section className="border border-border/50 p-6 text-sm text-muted space-y-2">
        <p className="text-gold font-mono text-xs uppercase tracking-widest">Webhook en Meta</p>
        <p>1. Usa ngrok en local: <code className="text-foreground">ngrok http 3000</code></p>
        <p>2. Callback URL: <code className="text-foreground">{status?.webhookUrl}</code></p>
        <p>3. Verify token: el valor de WHATSAPP_WEBHOOK_VERIFY_TOKEN en .env.local</p>
        <p>4. Suscríbete al campo <strong>messages</strong></p>
      </section>
    </div>
  );
}
