export const metadata = { title: 'Contacto' };

export default function ContactoPage() {
  return (
    <section className="py-24 px-6 max-w-xl mx-auto">
      <h1 className="font-display text-4xl mb-6">Contacto</h1>
      <p className="text-muted mb-8">Escríbenos para consultas, pedidos personalizados o citas en tienda.</p>
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Nombre"
          className="w-full border border-amber/20 px-4 py-3 outline-none focus:border-champagne"
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full border border-amber/20 px-4 py-3 outline-none focus:border-champagne"
        />
        <textarea
          placeholder="Mensaje"
          rows={5}
          className="w-full border border-amber/20 px-4 py-3 outline-none focus:border-champagne"
        />
        <button
          type="submit"
          className="bg-champagne text-amber px-8 py-3 text-sm uppercase tracking-widest"
        >
          Enviar
        </button>
      </form>
    </section>
  );
}
