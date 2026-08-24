import type { Metadata } from 'next';
import { Montserrat, Playfair_Display } from 'next/font/google';
import { TRPCProvider } from '@/lib/trpc/provider';
import { SkipLink } from '@/components/shared/SkipLink';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['700', '900'],
  variable: '--font-playfair',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Brissel Joyería',
    template: '%s | Brissel Joyería',
  },
  description:
    'Joyería de autor con catálogo de piezas en oro, plata y platino, y cotizador de metales con referencia de mercado en COP.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${playfair.variable} ${montserrat.variable}`}>
      <body className="bg-graphite-950 font-body font-light text-ivory antialiased">
        <SkipLink />
        <TRPCProvider>{children}</TRPCProvider>
      </body>
    </html>
  );
}
