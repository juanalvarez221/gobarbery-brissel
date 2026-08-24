import { MAX_PHOTO_BYTES } from '@/lib/quoter-flow';

export type QuoterPhoto = {
  id: string;
  name: string;
  dataUrl: string;
  size: number;
};

function readFileAsDataUrl(file: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('No se pudo leer la imagen'));
    reader.readAsDataURL(file);
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Imagen no válida'));
    img.src = src;
  });
}

export async function compressImageFile(
  file: File,
  maxWidth = 1280,
  quality = 0.82,
): Promise<QuoterPhoto> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Solo se permiten imágenes');
  }
  if (file.size > MAX_PHOTO_BYTES * 2) {
    throw new Error('La imagen supera el tamaño máximo permitido');
  }

  const original = await readFileAsDataUrl(file);
  const img = await loadImage(original);

  const scale = Math.min(1, maxWidth / img.width);
  const width = Math.round(img.width * scale);
  const height = Math.round(img.height * scale);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('No se pudo procesar la imagen');

  ctx.drawImage(img, 0, 0, width, height);
  const dataUrl = canvas.toDataURL('image/jpeg', quality);
  const size = Math.ceil((dataUrl.length * 3) / 4);

  if (size > MAX_PHOTO_BYTES) {
    throw new Error('La imagen comprimida sigue siendo muy grande. Prueba otra foto.');
  }

  return {
    id: crypto.randomUUID(),
    name: file.name,
    dataUrl,
    size,
  };
}
