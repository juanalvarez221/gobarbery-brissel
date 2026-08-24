import { Cart } from '@/components/shop/Cart';

export const metadata = { title: 'Carrito' };

export default function CarritoPage() {
  return (
    <section className="py-16 px-6 max-w-2xl mx-auto">
      <h1 className="font-display text-4xl font-black mb-8">Carrito</h1>
      <Cart />
    </section>
  );
}
