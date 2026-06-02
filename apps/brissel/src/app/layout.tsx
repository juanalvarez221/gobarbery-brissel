import type { Metadata } from 'next';
import { Cinzel, Inter, Montserrat } from 'next/font/google';
import { TRPCProvider } from '@/lib/trpc/provider';
import './globals.css';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-cinzel',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-montserrat',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Brissel Joyería',
    template: '%s | Brissel Joyería',
  },
  description:
    'Joyería de lujo, e-commerce y cotizador inteligente de oro en tiempo real. Herencia, precisión y confianza.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${cinzel.variable} ${montserrat.variable} ${inter.variable}`}>
      <body className="bg-slate-deep text-pearl antialiased">
        <TRPCProvider>{children}</TRPCProvider>
      </body>
    </html>
  );
}
