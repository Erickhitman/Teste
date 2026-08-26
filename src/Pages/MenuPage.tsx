import ProductCard from '../components/ProductCard';

import {
  categories,
  products,
} from '../data/mockData';

import type { Product } from '../data/mockData';

interface MenuPageProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  onProductPress: (product: Product) => void;
}

export default function MenuPage({
  selectedCategory,
  onCategoryChange,
  onProductPress,
}: MenuPageProps) {

  const filteredProducts =
    selectedCategory === 'Todos'
      ? products
      : products.filter(
          (product) =>
            product.category === selectedCategory
        );

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

      <div className="mb-10">

        <p
          className="font-semibold mb-2"
          style={{ color: '#E84910' }}
        >
          NOSSO CARDÁPIO
        </p>

        <h1
          className="text-4xl font-bold"
          style={{ color: '#1B365D' }}
        >
          Escolha o que você quer comer
        </h1>

      </div>

      {/* FILTROS */}
      <div className="flex gap-3 mb-10 overflow-x-auto pb-3 scrollbar-hide">

        <button
          onClick={() =>
            onCategoryChange('Todos')
          }
          className={`px-6 py-3 rounded-full whitespace-nowrap font-medium transition-colors ${
            selectedCategory === 'Todos'
              ? 'text-white'
              : 'bg-gray-100 text-gray-700'
          }`}
          style={
            selectedCategory === 'Todos'
              ? { backgroundColor: '#E84910' }
              : undefined
          }
        >
          Todos
        </button>

        {categories.map((category) => (

          <button
            key={category.id}
            onClick={() =>
              onCategoryChange(category.name)
            }
            className={`px-6 py-3 rounded-full whitespace-nowrap font-medium ${
              selectedCategory === category.name
                ? 'text-white'
                : 'bg-gray-100 text-gray-700'
            }`}
            style={
              selectedCategory === category.name
                ? { backgroundColor: '#E84910' }
                : undefined
            }
          >
            {category.icon} {category.name}
          </button>

        ))}

      </div>

      {/* PRODUTOS */}
      {filteredProducts.length > 0 ? (

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {filteredProducts.map((product) => (

            <ProductCard
              key={product.id}
              product={product}
              onClick={() =>
                onProductPress(product)
              }
            />

          ))}

        </div>

      ) : (

        <div className="text-center py-20">
          <p className="text-gray-500">
            Nenhum produto encontrado.
          </p>
        </div>

      )}

    </main>
  );
}