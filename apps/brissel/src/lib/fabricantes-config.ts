export type FabricantesSelection = {
  pieza: string;
  estilo: string;
  metalColor: string;
  kilates: string;
  tejido: string;
  acabado: string;
  grosor: string;
  largo: string;
  cierre: string;
  herraje: string;
  balines: string;
  grabado: string;
  notas: string;
};

export type VisualOption = {
  id: string;
  label: string;
  description?: string;
  image?: string;
};

export const FABRICANTES_DEFAULTS: FabricantesSelection = {
  pieza: 'pulsera',
  estilo: 'artesanal',
  metalColor: 'amarillo',
  kilates: 'gold_18k',
  tejido: 'macrame',
  acabado: 'brillante',
  grosor: '3mm',
  largo: 'ajustable',
  cierre: 'corredizo',
  herraje: 'caballo',
  balines: 'diamantados',
  grabado: 'no',
  notas: '',
};

export const FABRICANTES_PIEZAS = [
  { id: 'cadena', label: 'Cadena' },
  { id: 'dije', label: 'Dije' },
  { id: 'pulsera', label: 'Pulsera' },
  { id: 'anillo', label: 'Anillo' },
  { id: 'areta', label: 'Areta' },
  { id: 'topo', label: 'Topo' },
] as const;

export const FABRICANTES_ESTILOS = [
  { id: 'clasico', label: 'Clásico' },
  { id: 'contemporaneo', label: 'Contemporáneo' },
  { id: 'artesanal', label: 'Artesanal' },
  { id: 'minimal', label: 'Minimal' },
  { id: 'deportivo', label: 'Deportivo / urbano' },
  { id: 'herraje', label: 'Con herraje simbólico' },
] as const;

export const FABRICANTES_METAL_COLOR = [
  { id: 'amarillo', label: 'Oro amarillo' },
  { id: 'blanco', label: 'Oro blanco' },
  { id: 'rosa', label: 'Oro rosa' },
  { id: 'bicolor', label: 'Bicolor' },
] as const;

export const FABRICANTES_KILATES = [
  { id: 'gold_10k', label: '10k' },
  { id: 'gold_14k', label: '14k' },
  { id: 'gold_18k', label: '18k' },
  { id: 'gold_22k', label: '22k' },
  { id: 'consultar', label: 'A consultar' },
] as const;

/** Tejidos con referencia visual para selección intuitiva */
export const FABRICANTES_TEJIDOS: VisualOption[] = [
  {
    id: 'cubana',
    label: 'Cubana',
    description: 'Eslabones entrelazados, presencia marcada.',
    image: '/fabricantes/tejidos/cubana.jpg',
  },
  {
    id: 'figaro',
    label: 'Fígaro',
    description: 'Patrón 3+1, ritmo clásico.',
    image: '/fabricantes/tejidos/figaro.jpg',
  },
  {
    id: 'singapore',
    label: 'Singapore',
    description: 'Giro suave, brillo continuo.',
    image: '/fabricantes/tejidos/singapore.jpg',
  },
  {
    id: 'trenza',
    label: 'Trenza / rope',
    description: 'Torcido tipo cuerda.',
    image: '/fabricantes/tejidos/trenza.jpg',
  },
  {
    id: 'eslabon',
    label: 'Eslabón',
    description: 'Eslabones ovalados tradicionales.',
    image: '/fabricantes/tejidos/eslabon.jpg',
  },
  {
    id: 'box',
    label: 'Box / cuadrada',
    description: 'Eslabones cuadrados, línea limpia.',
    image: '/fabricantes/tejidos/box.jpg',
  },
  {
    id: 'espiga',
    label: 'Espiga',
    description: 'Textura en V, volumen elegante.',
    image: '/fabricantes/tejidos/espiga.jpg',
  },
  {
    id: 'malla',
    label: 'Malla',
    description: 'Tejido flexible tipo red.',
    image: '/fabricantes/tejidos/malla.jpg',
  },
  {
    id: 'macrame',
    label: 'Macramé / cordón',
    description: 'Tejido artesanal en cordón.',
    image: '/fabricantes/tejidos/macrame.jpg',
  },
  {
    id: 'liso',
    label: 'Liso / snake',
    description: 'Superficie continua y fluida.',
    image: '/fabricantes/tejidos/liso.jpg',
  },
  {
    id: 'foto-ref',
    label: 'Cadena oro (ref. real)',
    description: 'Referencia fotográfica de cadena en oro.',
    image: '/fabricantes/tejidos/foto-cadena-oro.jpg',
  },
];

export const FABRICANTES_ACABADOS = [
  { id: 'brillante', label: 'Brillante' },
  { id: 'mate', label: 'Mate' },
  { id: 'satinado', label: 'Satinado' },
  { id: 'diamantado', label: 'Diamantado' },
  { id: 'mixto', label: 'Mixto' },
] as const;

export const FABRICANTES_GROSORES = [
  { id: '1.5mm', label: '1.5 mm' },
  { id: '2mm', label: '2 mm' },
  { id: '3mm', label: '3 mm' },
  { id: '4mm', label: '4 mm' },
  { id: '5mm', label: '5 mm+' },
  { id: 'consultar', label: 'A definir' },
] as const;

export const FABRICANTES_LARGOS = [
  { id: '16cm', label: '16 cm' },
  { id: '18cm', label: '18 cm' },
  { id: '20cm', label: '20 cm' },
  { id: '22cm', label: '22 cm' },
  { id: '45cm', label: '45 cm (cadena)' },
  { id: '50cm', label: '50 cm (cadena)' },
  { id: '60cm', label: '60 cm (cadena)' },
  { id: 'ajustable', label: 'Ajustable' },
  { id: 'medir', label: 'Tomar medida en taller' },
] as const;

export const FABRICANTES_CIERRES = [
  { id: 'corredizo', label: 'Corredizo' },
  { id: 'mosqueton', label: 'Mosquetón' },
  { id: 'caja', label: 'Caja / box' },
  { id: 'resorte', label: 'Resorte' },
  { id: 'iman', label: 'Imán' },
  { id: 'sin', label: 'Sin cierre / continuo' },
] as const;

export const FABRICANTES_HERRAJES = [
  { id: 'ninguno', label: 'Sin herraje' },
  { id: 'caballo', label: 'Caballo / herradura' },
  { id: 'cruz', label: 'Cruz' },
  { id: 'inicial', label: 'Inicial / letra' },
  { id: 'corazon', label: 'Corazón' },
  { id: 'personalizado', label: 'Personalizado' },
] as const;

export const FABRICANTES_BALINES = [
  { id: 'no', label: 'Sin balines' },
  { id: 'lisos', label: 'Balines lisos' },
  { id: 'diamantados', label: 'Balines diamantados' },
  { id: 'mixto', label: 'Lisos + diamantados' },
] as const;

export const FABRICANTES_GRABADO = [
  { id: 'no', label: 'Sin grabado' },
  { id: 'texto', label: 'Texto / nombre' },
  { id: 'fecha', label: 'Fecha' },
  { id: 'simbolo', label: 'Símbolo' },
] as const;

export function labelFrom(
  options: readonly { id: string; label: string }[] | VisualOption[],
  id: string,
): string {
  return options.find((o) => o.id === id)?.label ?? id;
}
