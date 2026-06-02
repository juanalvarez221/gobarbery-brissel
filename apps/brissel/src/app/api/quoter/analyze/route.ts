import { NextResponse } from 'next/server';

/** Análisis con OpenAI Vision — implementación completa en paso 10 */
export async function POST() {
  return NextResponse.json(
    {
      message: 'Endpoint de análisis IA pendiente de configuración OPENAI_API_KEY',
    },
    { status: 501 },
  );
}
