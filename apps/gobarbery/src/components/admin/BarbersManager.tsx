'use client';

import { useState } from 'react';
import { trpc } from '@/lib/trpc/client';

const emptyForm = {
  name: '',
  bio: '',
  specialties: '',
  photoUrl: '',
  instagramUrl: '',
  order: 0,
};

export function BarbersManager() {
  const utils = trpc.useUtils();
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  const { data: barbers, isLoading } = trpc.barbers.listAll.useQuery();
  const create = trpc.barbers.create.useMutation({
    onSuccess: async () => {
      setForm(emptyForm);
      setMessage('Barbero creado correctamente.');
      await utils.barbers.listAll.invalidate();
      await utils.barbers.list.invalidate();
    },
    onError: (err) => setMessage(err.message),
  });
  const update = trpc.barbers.update.useMutation({
    onSuccess: async () => {
      setEditingId(null);
      setForm(emptyForm);
      setMessage('Barbero actualizado.');
      await utils.barbers.listAll.invalidate();
      await utils.barbers.list.invalidate();
    },
    onError: (err) => setMessage(err.message),
  });

  function startEdit(barber: NonNullable<typeof barbers>[number]) {
    setEditingId(barber.id);
    setForm({
      name: barber.name,
      bio: barber.bio ?? '',
      specialties: (barber.specialties ?? []).join(', '),
      photoUrl: barber.photoUrl ?? '',
      instagramUrl: barber.instagramUrl ?? '',
      order: barber.order ?? 0,
    });
    setMessage('');
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage('');
    const payload = {
      name: form.name,
      bio: form.bio || undefined,
      specialties: form.specialties
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      photoUrl: form.photoUrl || undefined,
      instagramUrl: form.instagramUrl || undefined,
      order: form.order,
    };

    if (editingId) {
      update.mutate({ id: editingId, ...payload });
    } else {
      create.mutate(payload);
    }
  }

  return (
    <div className="grid gap-8 xl:grid-cols-5">
      <form onSubmit={handleSubmit} className="space-y-4 xl:col-span-2">
        <h2 className="font-heading text-xl">{editingId ? 'Editar barbero' : 'Nuevo barbero'}</h2>
        {message && <p className="text-sm text-gold">{message}</p>}

        <Field label="Nombre" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
        <Field
          label="Bio"
          value={form.bio}
          onChange={(v) => setForm({ ...form, bio: v })}
          textarea
        />
        <Field
          label="Especialidades (separadas por coma)"
          value={form.specialties}
          onChange={(v) => setForm({ ...form, specialties: v })}
        />
        <Field
          label="URL foto"
          value={form.photoUrl}
          onChange={(v) => setForm({ ...form, photoUrl: v })}
        />
        <Field
          label="Instagram"
          value={form.instagramUrl}
          onChange={(v) => setForm({ ...form, instagramUrl: v })}
        />
        <Field
          label="Orden"
          type="number"
          value={String(form.order)}
          onChange={(v) => setForm({ ...form, order: Number(v) || 0 })}
        />

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={create.isPending || update.isPending}
            className="border border-gold px-4 py-2 text-xs uppercase tracking-widest text-gold hover:bg-gold hover:text-black disabled:opacity-50"
          >
            {editingId ? 'Guardar cambios' : 'Crear barbero'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(emptyForm);
              }}
              className="text-muted text-xs uppercase tracking-widest hover:text-foreground"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <div className="xl:col-span-3">
        <h2 className="font-heading mb-4 text-xl">Equipo</h2>
        {isLoading ? (
          <p className="text-muted text-sm">Cargando barberos...</p>
        ) : (
          <div className="space-y-3">
            {barbers?.map((barber) => (
              <div
                key={barber.id}
                className="flex flex-col gap-3 border border-border p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-medium">{barber.name}</p>
                  <p className="text-muted text-xs">{barber.slug}</p>
                  {barber.bio && <p className="text-muted mt-1 text-sm">{barber.bio}</p>}
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded px-2 py-0.5 text-xs ${barber.isActive ? 'text-gold border border-gold/30' : 'text-muted border border-border'}`}
                  >
                    {barber.isActive ? 'Activo' : 'Inactivo'}
                  </span>
                  <button
                    type="button"
                    onClick={() => startEdit(barber)}
                    className="text-muted text-xs hover:text-gold"
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      update.mutate({ id: barber.id, isActive: !barber.isActive })
                    }
                    className="text-muted text-xs hover:text-gold"
                  >
                    {barber.isActive ? 'Desactivar' : 'Activar'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  required,
  textarea,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  textarea?: boolean;
  type?: string;
}) {
  const className =
    'w-full border border-border bg-transparent px-3 py-2 text-sm focus:border-gold outline-none';

  return (
    <div>
      <label className="text-muted mb-1 block text-xs uppercase tracking-widest">{label}</label>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          className={className}
        />
      ) : (
        <input
          type={type}
          value={value}
          required={required}
          onChange={(e) => onChange(e.target.value)}
          className={className}
        />
      )}
    </div>
  );
}
