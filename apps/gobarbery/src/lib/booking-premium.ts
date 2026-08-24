export type PremiumIconId =
  | 'silence'
  | 'chat'
  | 'mentor'
  | 'slow'
  | 'balanced'
  | 'express'
  | 'hot-towel'
  | 'cold-compress'
  | 'scalp'
  | 'blade'
  | 'cologne'
  | 'oil'
  | 'matte'
  | 'clean'
  | 'jazz'
  | 'lofi'
  | 'rock'
  | 'latin'
  | 'mute'
  | 'neutral'
  | 'citrus'
  | 'sandal'
  | 'leather'
  | 'mint'
  | 'warm-light'
  | 'studio-light'
  | 'cinema';

export type PremiumOption = {
  id: string;
  label: string;
  description: string;
  icon: PremiumIconId;
  /** Sets silentMode when this talk option is chosen */
  silent?: boolean;
};

export type PremiumChapterId =
  | 'talk'
  | 'pace'
  | 'comfort'
  | 'finishing'
  | 'music'
  | 'scent'
  | 'lighting';

export type PremiumChapter = {
  id: PremiumChapterId;
  step: string;
  title: string;
  subtitle: string;
  storeKey:
    | 'preferredTalk'
    | 'preferredPace'
    | 'preferredTowel'
    | 'preferredFinishing'
    | 'preferredMusic'
    | 'preferredScent'
    | 'preferredLighting';
  options: readonly PremiumOption[];
};

export const PREMIUM_CHAPTERS: readonly PremiumChapter[] = [
  {
    id: 'talk',
    step: '01',
    title: 'La conversación',
    subtitle: 'Define el tono de la silla desde el primer minuto.',
    storeKey: 'preferredTalk',
    options: [
      {
        id: 'talk-silence',
        label: 'Estudio en silencio',
        description: 'Consulta breve al inicio. Luego, enfoque total sin charla casual.',
        icon: 'silence',
        silent: true,
      },
      {
        id: 'talk-easy',
        label: 'Charla cómoda',
        description: 'Conversación natural, al ritmo que te salga.',
        icon: 'chat',
      },
      {
        id: 'talk-mentor',
        label: 'Mentoría de estilo',
        description: 'El barbero te guía en look, productos y mantenimiento.',
        icon: 'mentor',
      },
    ],
  },
  {
    id: 'pace',
    step: '02',
    title: 'El ritmo',
    subtitle: 'Cómo quieres sentir el tiempo del servicio.',
    storeKey: 'preferredPace',
    options: [
      {
        id: 'pace-slow',
        label: 'Sin prisa',
        description: 'Ritual pausado, con detalle y calma.',
        icon: 'slow',
      },
      {
        id: 'pace-balanced',
        label: 'Equilibrado',
        description: 'Precisión y fluidez, sin alargar de más.',
        icon: 'balanced',
      },
      {
        id: 'pace-express',
        label: 'Ágil y preciso',
        description: 'Eficiente, limpio y al punto.',
        icon: 'express',
      },
    ],
  },
  {
    id: 'comfort',
    step: '03',
    title: 'Ritual de confort',
    subtitle: 'El gesto que marca la diferencia en la silla.',
    storeKey: 'preferredTowel',
    options: [
      {
        id: 'comfort-hot',
        label: 'Toalla caliente',
        description: 'Apertura facial con vapor suave para relajar.',
        icon: 'hot-towel',
      },
      {
        id: 'comfort-scalp',
        label: 'Masaje craneal',
        description: 'Minutos de presión y alivio en cuero cabelludo.',
        icon: 'scalp',
      },
      {
        id: 'comfort-cold',
        label: 'Compresa fresca de cierre',
        description: 'Compresa fría para sellar y despertar la piel.',
        icon: 'cold-compress',
      },
      {
        id: 'comfort-blade',
        label: 'Toque de navaja tibia',
        description: 'Detalle final con navaja a temperatura controlada.',
        icon: 'blade',
      },
    ],
  },
  {
    id: 'finishing',
    step: '04',
    title: 'Acabado firma',
    subtitle: 'Cómo quieres salir de la barbería.',
    storeKey: 'preferredFinishing',
    options: [
      {
        id: 'finish-cologne',
        label: 'Colonia firma',
        description: 'Toque aromático limpio al cerrar el servicio.',
        icon: 'cologne',
      },
      {
        id: 'finish-oil',
        label: 'Aceite nutritivo',
        description: 'Brillo controlado y cuidado de barba o cutis.',
        icon: 'oil',
      },
      {
        id: 'finish-matte',
        label: 'Textura mate',
        description: 'Spray o cera ligera para peinado con volumen seco.',
        icon: 'matte',
      },
      {
        id: 'finish-clean',
        label: 'Peinado limpio',
        description: 'Sin producto extra: solo forma y precisión.',
        icon: 'clean',
      },
    ],
  },
  {
    id: 'music',
    step: '05',
    title: 'Soundtrack',
    subtitle: 'La banda sonora de tu visita.',
    storeKey: 'preferredMusic',
    options: [
      {
        id: 'music-jazz',
        label: 'Jazz de salón',
        description: 'Suave, elegante, volumen bajo.',
        icon: 'jazz',
      },
      {
        id: 'music-lofi',
        label: 'Focus lo-fi',
        description: 'Ambiente concentrado, sin distracciones.',
        icon: 'lofi',
      },
      {
        id: 'music-rock',
        label: 'Rock clásico soft',
        description: 'Clásicos en volumen de fondo.',
        icon: 'rock',
      },
      {
        id: 'music-latin',
        label: 'Latín lounge',
        description: 'Salsa suave o latino relajado.',
        icon: 'latin',
      },
      {
        id: 'music-mute',
        label: 'Sin música',
        description: 'Solo el sonido del oficio.',
        icon: 'mute',
      },
    ],
  },
  {
    id: 'scent',
    step: '06',
    title: 'Aroma de cabina',
    subtitle: 'Una nota sutil en el aire, nunca invasiva.',
    storeKey: 'preferredScent',
    options: [
      {
        id: 'scent-neutral',
        label: 'Neutro limpio',
        description: 'Sin aroma artificial.',
        icon: 'neutral',
      },
      {
        id: 'scent-citrus',
        label: 'Cítrico bergamota',
        description: 'Fresco, luminoso, de día.',
        icon: 'citrus',
      },
      {
        id: 'scent-sandal',
        label: 'Sándalo ahumado',
        description: 'Cálido y sereno.',
        icon: 'sandal',
      },
      {
        id: 'scent-leather',
        label: 'Cuero & madera',
        description: 'Perfil clásico de barbería.',
        icon: 'leather',
      },
      {
        id: 'scent-mint',
        label: 'Menta limpia',
        description: 'Frescor limpio post-servicio.',
        icon: 'mint',
      },
    ],
  },
  {
    id: 'lighting',
    step: '07',
    title: 'Luz de ambiente',
    subtitle: 'La atmósfera visual de tu silla.',
    storeKey: 'preferredLighting',
    options: [
      {
        id: 'light-warm',
        label: 'Luz cálida',
        description: 'Intimidad y relax.',
        icon: 'warm-light',
      },
      {
        id: 'light-studio',
        label: 'Luz de estudio',
        description: 'Clara y precisa para el detalle.',
        icon: 'studio-light',
      },
      {
        id: 'light-cinema',
        label: 'Ambiente cine',
        description: 'Tenue, con foco en el espejo.',
        icon: 'cinema',
      },
    ],
  },
] as const;

export type PremiumPresetId = 'executive' | 'spa' | 'social';

export type PremiumPreset = {
  id: PremiumPresetId;
  label: string;
  description: string;
  values: {
    preferredTalk: string;
    preferredPace: string;
    preferredTowel: string;
    preferredFinishing: string;
    preferredMusic: string;
    preferredScent: string;
    preferredLighting: string;
    silentMode: boolean;
  };
};

export const PREMIUM_PRESETS: readonly PremiumPreset[] = [
  {
    id: 'executive',
    label: 'Modo ejecutivo',
    description: 'Silencio, precisión y salida impecable.',
    values: {
      preferredTalk: 'Estudio en silencio',
      preferredPace: 'Equilibrado',
      preferredTowel: 'Toalla caliente',
      preferredFinishing: 'Colonia firma',
      preferredMusic: 'Jazz de salón',
      preferredScent: 'Neutro limpio',
      preferredLighting: 'Luz de estudio',
      silentMode: true,
    },
  },
  {
    id: 'spa',
    label: 'Ritual spa',
    description: 'Sin prisa, confort profundo y aroma cálido.',
    values: {
      preferredTalk: 'Charla cómoda',
      preferredPace: 'Sin prisa',
      preferredTowel: 'Masaje craneal',
      preferredFinishing: 'Aceite nutritivo',
      preferredMusic: 'Focus lo-fi',
      preferredScent: 'Sándalo ahumado',
      preferredLighting: 'Luz cálida',
      silentMode: false,
    },
  },
  {
    id: 'social',
    label: 'Street clean',
    description: 'Energía ligera, textura mate y vibe urbana.',
    values: {
      preferredTalk: 'Mentoría de estilo',
      preferredPace: 'Ágil y preciso',
      preferredTowel: 'Toque de navaja tibia',
      preferredFinishing: 'Textura mate',
      preferredMusic: 'Rock clásico soft',
      preferredScent: 'Cítrico bergamota',
      preferredLighting: 'Ambiente cine',
      silentMode: false,
    },
  },
];

export function countPremiumSelections(prefs: {
  preferredTalk?: string;
  preferredPace?: string;
  preferredTowel?: string;
  preferredFinishing?: string;
  preferredMusic?: string;
  preferredScent?: string;
  preferredLighting?: string;
}): number {
  return PREMIUM_CHAPTERS.filter((chapter) => Boolean(prefs[chapter.storeKey])).length;
}
