export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  rating?: number;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: 'Muy juicioso el servicio. Salí como quería.',
    author: 'Andrés Montoya',
    rating: 5,
  },
  {
    id: '2',
    quote: 'Recomendadísimo.',
    author: 'Diego',
    rating: 5,
  },
  {
    id: '3',
    quote:
      'Llevaba tiempo buscando un sitio donde cuiden el detalle de verdad. El corte quedó muy bien delineado y la barba impecable.',
    author: 'Carlos Villamizar',
    rating: 5,
  },
  {
    id: '4',
    quote: 'Ambiente limpio, trato serio y buena conversación. Se nota el cuidado.',
    author: 'Mateo López',
    rating: 5,
  },
  {
    id: '5',
    quote: 'Reservé en línea y me atendieron puntual. Todo muy organizado.',
    author: 'Julián',
    rating: 5,
  },
  {
    id: '6',
    quote: 'La barba quedó fina. Detalle en cada línea.',
    author: 'Santiago Henao',
    rating: 5,
  },
  {
    id: '7',
    quote:
      'Me explicaron qué le quedaba bien al rostro y lo hicieron tal cual. Cercanos, pero muy profesionales.',
    author: 'Felipe Giraldo',
    rating: 5,
  },
  {
    id: '8',
    quote: 'Un gustazo venir acá.',
    author: 'Nicolás',
    rating: 5,
  },
  {
    id: '9',
    quote:
      'Primera vez y quedé tan satisfecho que ya agendé la próxima. El combo corte y barba vale totalmente la pena.',
    author: 'Camilo Restrepo',
    rating: 5,
  },
  {
    id: '10',
    quote: 'Buen consejo de estilo sin enredos.',
    author: 'Daniel',
    rating: 5,
  },
  {
    id: '11',
    quote: 'Rápido, limpio y con acabado muy cuidado. Eso se agradece.',
    author: 'Jorge Marín',
    rating: 5,
  },
  {
    id: '12',
    quote: 'Mi sitio de confianza en la ciudad.',
    author: 'Ricardo',
    rating: 5,
  },
  {
    id: '13',
    quote:
      'Pedí el ritual completo y se nota la diferencia: exfoliación, mascarilla, todo muy bien hecho. Salí renovado.',
    author: 'Óscar Duque',
    rating: 5,
  },
  {
    id: '14',
    quote: 'Equipo serio que sabe lo que hace.',
    author: 'Mauricio B.',
    rating: 5,
  },
  {
    id: '15',
    quote: 'En una sola visita mejoré mucho la imagen. Muy recomendado.',
    author: 'Esteban Correa',
    rating: 5,
  },
  {
    id: '16',
    quote: 'Todo fino.',
    author: 'Iván',
    rating: 5,
  },
  {
    id: '17',
    quote: 'Puntual, higiénico y con buen acabado. Así da gusto volver.',
    author: 'Alejandro Nieto',
    rating: 5,
  },
  {
    id: '18',
    quote: 'Vuelvo cada mes. De verdad que cumplen.',
    author: 'Pablo',
    rating: 5,
  },
  {
    id: '19',
    quote:
      'Me sentí escuchado desde que me senté. Nada de apuro: revisaron contornos, simetría y quedó muy bien presentado.',
    author: 'Hernán Quintero',
    rating: 5,
  },
  {
    id: '20',
    quote: 'Cada cita ha sido mejor que la anterior.',
    author: 'Tomás',
    rating: 5,
  },
];

export function splitIntoColumns<T>(items: T[], columns: number): T[][] {
  const cols: T[][] = Array.from({ length: columns }, () => []);
  items.forEach((item, index) => {
    cols[index % columns]?.push(item);
  });
  return cols;
}
