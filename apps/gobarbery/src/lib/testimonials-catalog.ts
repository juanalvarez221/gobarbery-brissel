export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  rating?: number;
};

export const TESTIMONIALS: Testimonial[] = [
  { id: '1', quote: 'Me sentí escuchado desde el primer minuto. Salí renovado.', author: 'Andrés M.', rating: 5 },
  { id: '2', quote: 'Servicio profesional y personalizado. Vuelvo siempre.', author: 'Diego R.', rating: 5 },
  { id: '3', quote: 'El mejor corte que he tenido en años. Precisión total.', author: 'Carlos V.', rating: 5 },
  { id: '4', quote: 'Ambiente premium y barberos de primer nivel.', author: 'Mateo L.', rating: 5 },
  { id: '5', quote: 'Reserva fácil y puntualidad impecable.', author: 'Julián P.', rating: 5 },
  { id: '6', quote: 'La barba quedó perfecta. Detalle en cada línea.', author: 'Santiago H.', rating: 5 },
  { id: '7', quote: 'Trato cercano sin perder profesionalismo.', author: 'Felipe G.', rating: 5 },
  { id: '8', quote: 'Salí con otra energía. Experiencia completa.', author: 'Nicolás T.', rating: 5 },
  { id: '9', quote: 'Recomendado al 100%. Estándar de lujo.', author: 'Camilo R.', rating: 5 },
  { id: '10', quote: 'Asesoría de estilo que marca la diferencia.', author: 'Daniel A.', rating: 5 },
  { id: '11', quote: 'Rápido, limpio y con acabado impecable.', author: 'Jorge M.', rating: 5 },
  { id: '12', quote: 'Mi barbería de confianza en la ciudad.', author: 'Ricardo S.', rating: 5 },
  { id: '13', quote: 'El ritual completo vale cada peso.', author: 'Óscar D.', rating: 5 },
  { id: '14', quote: 'Profesionales que dominan su oficio.', author: 'Mauricio B.', rating: 5 },
  { id: '15', quote: 'Imagen elevada en una sola visita.', author: 'Esteban C.', rating: 5 },
  { id: '16', quote: 'Atención al detalle que se nota al instante.', author: 'Iván F.', rating: 5 },
  { id: '17', quote: 'Puntual, higiénico y con estilo.', author: 'Alejandro N.', rating: 5 },
  { id: '18', quote: 'La experiencia GoBarbery es otro nivel.', author: 'Pablo E.', rating: 5 },
  { id: '19', quote: 'Confianza total con el equipo.', author: 'Hernán Q.', rating: 5 },
  { id: '20', quote: 'Cada cita supera la anterior.', author: 'Tomás W.', rating: 5 },
];

export function splitIntoColumns<T>(items: T[], columns: number): T[][] {
  const cols: T[][] = Array.from({ length: columns }, () => []);
  items.forEach((item, index) => {
    cols[index % columns]?.push(item);
  });
  return cols;
}
