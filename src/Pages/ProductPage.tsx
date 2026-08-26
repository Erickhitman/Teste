import {
  Star,
  Plus,
  Minus,
  ChevronLeft,
} from 'lucide-react';

import {
  addons,
} from '../data/mockData';

import type {
  Product,
  Addon,
} from '../data/mockData';

import { useState } from 'react';

interface ProductPageProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (
    product: Product,
    quantity: number,
    addons: Addon[]
  ) => void;
}

export default function ProductPage({
  product,
  onBack,
  onAddToCart,
}: ProductPageProps) {

  const [quantity, setQuantity] = useState(1);

  const [selectedAddons, setSelectedAddons] =
    useState<Addon[]>([]);

  const addonsTotal = selectedAddons.reduce(
    (sum, addon) => sum + addon.price,
    0
  );

  const total =
    (product.price + addonsTotal) * quantity;

  const toggleAddon = (addon: Addon) => {

    const exists = selectedAddons.some(
      (item) => item.id === addon.id
    );

    if (exists) {
      setSelectedAddons(
        selectedAddons.filter(
          (item) => item.id !== addon.id
        )
      );
    } else {
      setSelectedAddons([
        ...selectedAddons,
        addon,
      ]);
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

      <button
        onClick={onBack}
        className="flex items-center gap-2 mb-8 font-semibold"
        style={{ color: '#E84910' }}
      >
        <ChevronLeft className="w-5 h-5" />
        Voltar ao Menu
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

        {/* IMAGEM */}
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[450px] object-cover rounded-3xl shadow-xl"
          />
        </div>

        {/* INFORMAÇÕES */}
        <div>

          <div className="flex items-center mb-4">

            <Star
              className="w-6 h-6 text-yellow-400"
              fill="currentColor"
            />

            <span className="ml-2 text-lg text-gray-600">
              {product.rating}
            </span>

          </div>

          <h1
            className="text-4xl font-bold mb-4"
            style={{ color: '#1B365D' }}
          >
            {product.name}
          </h1>

          <p className="text-gray-600 text-lg mb-6">
            {product.description}
          </p>

          <div
            className="text-3xl font-bold mb-8"
            style={{ color: '#E84910' }}
          >
            R$ {product.price.toFixed(2)}
          </div>

          {/* QUANTIDADE */}
          <div className="mb-8">

            <h3 className="text-lg font-semibold mb-4">
              Quantidade
            </h3>

            <div className="flex items-center gap-5">

              <button
                onClick={() =>
                  setQuantity(
                    Math.max(1, quantity - 1)
                  )
                }
                className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
              >
                <Minus className="w-5 h-5" />
              </button>

              <span className="text-2xl font-semibold">
                {quantity}
              </span>

              <button
                onClick={() =>
                  setQuantity(quantity + 1)
                }
                className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
              >
                <Plus className="w-5 h-5" />
              </button>

            </div>

          </div>

          {/* ADICIONAIS */}
          <div className="mb-8">

            <h3 className="text-lg font-semibold mb-4">
              Adicione mais
            </h3>

            <div className="space-y-3">

              {addons.map((addon) => {

                const selected =
                  selectedAddons.some(
                    (item) => item.id === addon.id
                  );

                return (
                  <label
                    key={addon.id}
                    className={`flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                      selected
                        ? 'border-[#E84910]'
                        : 'border-gray-200'
                    }`}
                  >

                    <div className="flex items-center">

                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() =>
                          toggleAddon(addon)
                        }
                        className="w-5 h-5 accent-[#E84910]"
                      />

                      <span className="ml-4 text-2xl">
                        {addon.icon}
                      </span>

                      <span className="ml-4 font-medium">
                        {addon.name}
                      </span>

                    </div>

                    <span
                      className="font-semibold"
                      style={{ color: '#E84910' }}
                    >
                      +R$ {addon.price.toFixed(2)}
                    </span>

                  </label>
                );
              })}

            </div>
          </div>

          {/* TOTAL */}
          <div className="border-t pt-6">

            <div className="flex justify-between items-center mb-6">

              <span className="text-xl font-semibold">
                Total:
              </span>

              <span
                className="text-3xl font-bold"
                style={{ color: '#E84910' }}
              >
                R$ {total.toFixed(2)}
              </span>

            </div>

            <button
              onClick={() =>
                onAddToCart(
                  product,
                  quantity,
                  selectedAddons
                )
              }
              className="w-full text-white py-4 rounded-xl text-xl font-semibold hover:opacity-90 transition-opacity"
              style={{ backgroundColor: '#E84910' }}
            >
              Adicionar ao Carrinho
            </button>

          </div>

        </div>
      </div>
    </main>
  );
}