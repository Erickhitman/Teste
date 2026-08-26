interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({
  onNavigate,
}: FooterProps) {
  return (
    <footer
      className="text-white py-12 mt-16"
      style={{ backgroundColor: '#1B365D' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Marca */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              Aproveite Sua Comida
            </h3>

            <p className="text-gray-300">
              A melhor experiência de delivery
              da cidade.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">
              Links Rápidos
            </h4>

            <ul className="space-y-2 text-gray-300">

              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-white"
                >
                  Home
                </button>
              </li>

              <li>
                <button
                  onClick={() => onNavigate('menu')}
                  className="hover:text-white"
                >
                  Menu
                </button>
              </li>

              <li>
                <button
                  onClick={() =>
                    onNavigate('how-it-works')
                  }
                  className="hover:text-white"
                >
                  Como Funciona
                </button>
              </li>

            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="font-semibold mb-4">
              Contato
            </h4>

            <ul className="space-y-2 text-gray-300">
              <li>
                contato@aproveitesuacomida.com
              </li>
              <li>
                (11) 99999-9999
              </li>
            </ul>
          </div>

          {/* Redes */}
          <div>
            <h4 className="font-semibold mb-4">
              Redes Sociais
            </h4>

            <div className="flex gap-4 text-2xl">
              <span>📘</span>
              <span>📸</span>
              <span>🎵</span>
            </div>
          </div>

        </div>

        <div className="border-t border-white/20 mt-10 pt-6 text-center text-gray-300 text-sm">
          © 2026 Aproveite Sua Comida. Todos os direitos reservados.
        </div>

      </div>
    </footer>
  );
}