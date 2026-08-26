import {
  Star,
  Plus,
} from 'lucide-react';

import type { Product } from '../data/mockData';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

export default function ProductCard({
  product,
  onClick,
}: ProductCardProps) {
  return (
    <div
      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >

      <img
        src={product.image}
        alt={product.name}
        className="w-full h-52 object-cover"
      />

      <div className="p-5">

        <div className="flex items-center mb-2">
          <Star
            className="w-5 h-5 text-yellow-400"
            fill="currentColor"
          />

          <span className="ml-2 text-gray-600">
            {product.rating}
          </span>
        </div>

        <h3
          className="text-xl font-bold mb-2"
          style={{ color: '#1B365D' }}
        >
          {product.name}
        </h3>

        <p className="text-gray-600 text-sm mb-5 line-clamp-2">
          {product.description}
        </p>

        <div className="flex justify-between items-center">

          <span
            className="text-xl font-bold"
            style={{ color: '#E84910' }}
          >
            R$ {product.price.toFixed(2)}
          </span>

          <button
            onClick={onClick}
            className="w-11 h-11 rounded-full text-white flex items-center justify-center hover:scale-105 transition-transform"
            style={{ backgroundColor: '#E84910' }}
            aria-label={`Adicionar ${product.name}`}
          >
            <Plus className="w-5 h-5" />
          </button>

        </div>

      </div>
    </div>
  );
}