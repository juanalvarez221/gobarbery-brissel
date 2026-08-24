'use client';

import Image from 'next/image';
import { useCallback, useId, useRef, useState } from 'react';
import { MAX_QUOTER_PHOTOS } from '@/lib/quoter-flow';
import { compressImageFile } from '@/lib/quoter-photos';
import { useQuoterStore } from '@/stores/quoter-store';
import { cn } from '@repo/utils';

export function PhotoUpload() {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const photos = useQuoterStore((s) => s.photos);
  const addPhoto = useQuoterStore((s) => s.addPhoto);
  const removePhoto = useQuoterStore((s) => s.removePhoto);

  const remaining = MAX_QUOTER_PHOTOS - photos.length;

  const handleFiles = useCallback(
    async (files: FileList | File[]) => {
      setError(null);
      const list = Array.from(files).slice(0, remaining);
      if (list.length === 0) return;

      setLoading(true);
      try {
        for (const file of list) {
          const photo = await compressImageFile(file);
          addPhoto(photo);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'No se pudo adjuntar la foto');
      } finally {
        setLoading(false);
        if (inputRef.current) inputRef.current.value = '';
      }
    },
    [addPhoto, remaining],
  );

  return (
    <div className="space-y-4">
      <div>
        <p className="ui-label mb-1 block">Fotos de la joya</p>
        <p className="font-body text-xs font-light text-pearl">
          Opcional. Hasta {MAX_QUOTER_PHOTOS} fotos para que el equipo valide detalles antes de la
          compra.
        </p>
      </div>

      {remaining > 0 ? (
        <div
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              inputRef.current?.click();
            }
          }}
          onDragEnter={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={(event) => {
            event.preventDefault();
            setDragging(false);
          }}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            if (event.dataTransfer.files?.length) {
              void handleFiles(event.dataTransfer.files);
            }
          }}
          onClick={() => inputRef.current?.click()}
          className={cn(
            'flex min-h-[8.5rem] cursor-pointer flex-col items-center justify-center border border-dashed px-4 py-6 text-center transition-[border-color,background-color] duration-ui ease-editorial',
            dragging
              ? 'border-champagne bg-champagne/[0.06]'
              : 'border-[var(--brissel-border-strong)] bg-graphite-900/35 hover:border-platinum/60 hover:bg-graphite-900/55',
          )}
        >
          <span className="font-ui text-[0.65rem] uppercase tracking-[0.14em] text-ivory">
            {loading ? 'Procesando…' : 'Arrastra fotos o toca para subir'}
          </span>
          <span className="mt-2 font-body text-xs font-light text-stone">
            JPG o PNG · máx. 2 MB por foto · {remaining} restante{remaining === 1 ? '' : 's'}
          </span>
          <input
            id={inputId}
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
            multiple
            className="sr-only"
            onChange={(event) => {
              if (event.target.files?.length) void handleFiles(event.target.files);
            }}
          />
        </div>
      ) : null}

      {error ? (
        <p className="font-body text-xs text-red-300/90" role="alert">
          {error}
        </p>
      ) : null}

      {photos.length > 0 ? (
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {photos.map((photo) => (
            <li key={photo.id} className="relative aspect-square border border-[var(--brissel-border-subtle)]">
              <Image
                src={photo.dataUrl}
                alt={photo.name}
                fill
                unoptimized
                sizes="120px"
                className="object-cover"
              />
              <button
                type="button"
                aria-label={`Quitar ${photo.name}`}
                onClick={() => removePhoto(photo.id)}
                className="absolute right-1 top-1 inline-flex h-7 w-7 items-center justify-center border border-platinum/40 bg-graphite-950/85 font-ui text-[0.65rem] text-ivory transition-colors duration-feedback hover:border-champagne hover:text-champagne"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
