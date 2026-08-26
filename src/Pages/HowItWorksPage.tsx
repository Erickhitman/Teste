import {
  Menu,
  ShoppingCart,
  Phone,
  Star,
} from 'lucide-react';

export default function HowItWorksPage() {

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

      <div className="text-center mb-16">

        <p
          className="font-semibold mb-2"
          style={{ color: '#E84910' }}
        >
          SIMPLES E RÁPIDO
        </p>

        <h1
          className="text-4xl font-bold"
          style={{ color: '#1B365D' }}
        >
          Como Funciona
        </h1>

      </div>

      {/* ETAPAS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">

        <div className="text-center">

          <div
            className="w-28 h-28 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ backgroundColor: '#E84910' }}
          >
            <Menu className="w-14 h-14 text-white" />
          </div>

          <h3 className="text-2xl font-semibold mb-4">
            1. Escolha
          </h3>

          <p className="text-gray-600 text-lg">
            Navegue pelo nosso menu e escolha
            seus pratos favoritos.
          </p>

        </div>

        <div className="text-center">

          <div
            className="w-28 h-28 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ backgroundColor: '#E84910' }}
          >
            <ShoppingCart className="w-14 h-14 text-white" />
          </div>

          <h3 className="text-2xl font-semibold mb-4">
            2. Personalize
          </h3>

          <p className="text-gray-600 text-lg">
            Adicione ingredientes extras e
            personalize seu pedido.
          </p>

        </div>

        <div className="text-center">

          <div
            className="w-28 h-28 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ backgroundColor: '#E84910' }}
          >
            <Phone className="w-14 h-14 text-white" />
          </div>

          <h3 className="text-2xl font-semibold mb-4">
            3. Receba
          </h3>

          <p className="text-gray-600 text-lg">
            Receba sua refeição quentinha
            e aproveite.
          </p>

        </div>

      </div>

      {/* DEPOIMENTOS */}
      <section className="mb-20">

        <h2
          className="text-3xl font-bold text-center mb-12"
          style={{ color: '#1B365D' }}
        >
          O que nossos clientes dizem
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {[1, 2, 3].map((item) => (

            <div
              key={item}
              className="bg-white p-8 rounded-2xl shadow-lg"
            >

              <div className="flex mb-4">

                {[1, 2, 3, 4, 5].map(
                  (star) => (
                    <Star
                      key={star}
                      className="w-5 h-5 text-yellow-400"
                      fill="currentColor"
                    />
                  )
                )}

              </div>

              <p className="text-gray-600 mb-6">
                "Comida deliciosa, entrega rápida
                e atendimento excelente!"
              </p>

              <div className="flex items-center">

                <img
                  src="https://placehold.co/50x50"
                  alt="Cliente"
                  className="w-12 h-12 rounded-full"
                />

                <div className="ml-4">
                  <p className="font-semibold">
                    Cliente {item}
                  </p>

                  <p className="text-sm text-gray-500">
                    São Paulo, SP
                  </p>
                </div>

              </div>

            </div>

          ))}

        </div>
      </section>

      {/* CTA */}
      <section
        className="rounded-3xl p-12 text-center text-white"
        style={{ backgroundColor: '#1B365D' }}
      >

        <h2 className="text-3xl font-bold mb-4">
          Pronto para pedir?
        </h2>

        <p className="text-white/80 mb-8">
          Escolha seu prato favorito e
          aproveite sua comida.
        </p>

      </section>

    </main>
  );
}