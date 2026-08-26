import {
  ShoppingCart,
} from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  cartItemsCount: number;
  onNavigate: (page: string) => void;
  onOpenCart: () => void;
}

export default function Header({
  currentPage,
  cartItemsCount,
  onNavigate,
  onOpenCart,
}: HeaderProps) {
  return (
    <header className="bg-white shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex justify-between items-center h-20">

          {/* Logo */}
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center"
          >
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center"
              style={{ backgroundColor: '#E84910' }}
            >
              <span className="text-2xl">
                🍔
              </span>
            </div>

            <span
              className="ml-3 text-xl sm:text-2xl font-bold"
              style={{ color: '#1B365D' }}
            >
              Aproveite Sua Comida
            </span>
          </button>

          {/* Navegação */}
          <nav className="hidden md:flex items-center gap-8">

            <button
              onClick={() => onNavigate('home')}
              className={`font-medium transition-colors ${
                currentPage === 'home'
                  ? 'text-[#E84910]'
                  : 'text-gray-700 hover:text-[#E84910]'
              }`}
            >
              Home
            </button>

            <button
              onClick={() => onNavigate('menu')}
              className={`font-medium transition-colors ${
                currentPage === 'menu'
                  ? 'text-[#E84910]'
                  : 'text-gray-700 hover:text-[#E84910]'
              }`}
            >
              Menu
            </button>

            <button
              onClick={() => onNavigate('how-it-works')}
              className={`font-medium transition-colors ${
                currentPage === 'how-it-works'
                  ? 'text-[#E84910]'
                  : 'text-gray-700 hover:text-[#E84910]'
              }`}
            >
              Como Funciona
            </button>

          </nav>

          {/* Carrinho */}
          <button
            onClick={onOpenCart}
            className="relative p-2 text-gray-700 hover:text-[#E84910]"
          >
            <ShoppingCart className="w-7 h-7" />

            {cartItemsCount > 0 && (
              <span
                className="absolute -top-1 -right-1 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center"
                style={{ backgroundColor: '#E84910' }}
              >
                {cartItemsCount}
              </span>
            )}
          </button>

        </div>
      </div>
    </header>
  );
}