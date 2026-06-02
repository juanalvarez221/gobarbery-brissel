'use client';

import { useState } from 'react';
import { trpc } from '@/lib/trpc/client';
import { formatCurrency } from '@/lib/utils';

const emptyForm = {
  name: '',
  description: '',
  durationMinutes: 45,
  pricePesos: 35000,
  category: 'Corte',
  imageUrl: '',
};

export function ServicesManager() {
  const utils = trpc.useUtils();
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  const { data: services, isLoading } = trpc.services.listAll.useQuery();
  const create = trpc.services.create.useMutation({
    onSuccess: async () => {
      setForm(emptyForm);
      setMessage('Servicio creado correctamente.');
      await utils.services.listAll.invalidate();
      await utils.services.list.invalidate();
    },
    onError: (err) => setMessage(err.message),
  });
  const update = trpc.services.update.useMutation({
    onSuccess: async () => {
      setEditingId(null);
      setForm(emptyForm);
      setMessage('Servicio actualizado.');
      await utils.services.listAll.invalidate();
      await utils.services.list.invalidate();
    },
    onError: (err) => setMessage(err.message),
  });

  function startEdit(service: NonNullable<typeof services>[number]) {
    setEditingId(service.id);
    setForm({
      name: service.name,
      description: service.description ?? '',
      durationMinutes: service.durationMinutes,
      pricePesos: service.pricePesos,
      category: service.category ?? '',
      imageUrl: service.imageUrl ?? '',
    });
    setMessage('');
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage('');
    const payload = {
      name: form.name,
      description: form.description || undefined,
      durationMinutes: form.durationMinutes,
      pricePesos: form.pricePesos,
      category: form.category || undefined,
      imageUrl: form.imageUrl || undefined,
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
        <h2 className="font-heading text-xl">{editingId ? 'Editar servicio' : 'Nuevo servicio'}</h2>
        {message && <p className="text-sm text-gold">{message}</p>}

        <Field label="Nombre" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
        <Field
          label="Descripción"
          value={form.description}
          onChange={(v) => setForm({ ...form, description: v })}
          textarea
        />
        <Field
          label="Duración (min)"
          type="number"
          value={String(form.durationMinutes)}
          onChange={(v) => setForm({ ...form, durationMinutes: Number(v) || 30 })}
          required
        />
        <Field
          label="Precio (COP)"
          type="number"
          value={String(form.pricePesos)}
          onChange={(v) => setForm({ ...form, pricePesos: Number(v) || 0 })}
          required
        />
        <Field
          label="Categoría"
          value={form.category}
          onChange={(v) => setForm({ ...form, category: v })}
        />

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={create.isPending || update.isPending}
            className="border border-gold px-4 py-2 text-xs uppercase tracking-widest text-gold hover:bg-gold hover:text-black disabled:opacity-50"
          >
            {editingId ? 'Guardar cambios' : 'Crear servicio'}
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
        <h2 className="font-heading mb-4 text-xl">Catálogo</h2>
        {isLoading ? (
          <p className="text-muted text-sm">Cargando servicios...</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-muted">
                  <th className="py-3 pr-4">Servicio</th>
                  <th className="py-3 pr-4">Duración</th>
                  <th className="py-3 pr-4">Precio</th>
                  <th className="py-3 pr-4">Estado</th>
                  <th className="py-3">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {services?.map((service) => (
                  <tr key={service.id} className="border-b border-border/50">
                <td className="py-3 pr-4">
                  <p>{service.name}</p>
                  <p className="text-muted text-xs">
                    {service.category}
                    {service.isPopular ? ' · Popular' : ''}
                  </p>
                </td>
                    <td className="py-3 pr-4 font-mono">{service.durationMinutes} min</td>
                    <td className="py-3 pr-4 font-mono">
                      {formatCurrency(service.price)}
                    </td>
                    <td className="py-3 pr-4">
                      <span
                        className={`rounded px-2 py-0.5 text-xs ${service.isActive ? 'text-gold border border-gold/30' : 'text-muted border border-border'}`}
                      >
                        {service.isActive ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                    <td className="py-3">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => startEdit(service)}
                          className="text-muted text-xs hover:text-gold"
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            update.mutate({ id: service.id, isActive: !service.isActive })
                          }
                          className="text-muted text-xs hover:text-gold"
                        >
                          {service.isActive ? 'Desactivar' : 'Activar'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
