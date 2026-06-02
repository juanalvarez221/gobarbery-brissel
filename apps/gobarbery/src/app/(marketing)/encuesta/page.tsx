'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import { GoldButton } from '@/components/shared/GoldButton';
import { trpc } from '@/lib/trpc/client';

function SurveyForm() {
  const params = useSearchParams();
  const appointmentId = params.get('cita') ?? '';
  const phone = params.get('tel') ?? '';

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [done, setDone] = useState(false);

  const submit = trpc.experience.submitSurvey.useMutation({
    onSuccess: () => setDone(true),
  });

  if (!appointmentId || !phone) {
    return (
      <p className="text-muted text-sm">
        Enlace inválido. Usa el enlace que recibiste por WhatsApp después de tu cita.
      </p>
    );
  }

  if (done) {
    return (
      <p className="text-foreground text-sm">
        Gracias por tu opinión privada. Si algo no fue perfecto, nuestro equipo te contactará antes
        de que publiques en Google.
      </p>
    );
  }

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        submit.mutate({ appointmentId, phone, rating, comment: comment || undefined });
      }}
    >
      <div>
        <p className="text-muted mb-3 text-sm">¿Quedaste 100% satisfecho con tu corte?</p>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setRating(n)}
              className={`h-10 w-10 border text-sm transition-colors ${
                rating === n
                  ? 'border-gold bg-gold/20 text-foreground'
                  : 'border-border text-muted hover:border-gold/40'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Comentario opcional (solo para el equipo)"
        rows={3}
        className="w-full border border-border bg-carbon px-3 py-2 text-sm text-foreground"
      />
      <GoldButton type="submit" className="px-6 py-2 text-[10px]" disabled={submit.isPending}>
        Enviar encuesta privada
      </GoldButton>
      {submit.error && (
        <p className="text-sm text-red-400">{submit.error.message}</p>
      )}
    </form>
  );
}

export default function EncuestaPage() {
  return (
    <main className="mx-auto max-w-md px-6 py-16">
      <h1 className="font-heading text-2xl text-foreground">Tu opinión importa</h1>
      <p className="text-muted mt-2 text-sm leading-relaxed">
        Respuesta confidencial — no se publica en Google. Nos ayuda a mejorar antes de que salgas
        del local.
      </p>
      <div className="card-elegant mt-8 p-6">
        <Suspense fallback={<p className="text-muted text-sm">Cargando…</p>}>
          <SurveyForm />
        </Suspense>
      </div>
    </main>
  );
}
