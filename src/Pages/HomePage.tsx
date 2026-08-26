import {
  ShoppingCart,
  X,
  Trash2,
  Plus,
  Minus,
} from 'lucide-react';

import type { CartItem } from '../data/mockData';

interface CartSidebarProps {
  showCart: boolean;
  cart: CartItem[];
  cartItemsCount: number;
  cartTotal: number;
  deliveryFee: number;
  finalTotal: number;
  onClose: () => void;
  onRemove: (cartId: number) => void;
  onUpdateQuantity: (
    cartId: number,
    delta: number
  ) => void;
  onGoToMenu: () => void;
  onCheckout: () => void;
}

export default function CartSidebar({
  showCart,
  cart,
  cartItemsCount,
  cartTotal,
  deliveryFee,
  finalTotal,
  onClose,
  onRemove,
  onUpdateQuantity,
  onGoToMenu,
  onCheckout,
}: CartSidebarProps) {

  if (!showCart) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50">

      {/* Fundo */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      {/* Sidebar */}
      <aside className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl overflow-y-auto">

        <div className="p-6">

          {/* Header */}
          <div className="flex justify-between items-center mb-6">

            <h2
              className="text-2xl font-bold"
              style={{ color: '#1B365D' }}
            >
              Seu Carrinho ({cartItemsCount})
            </h2>

            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <X className="w-6 h-6" />
            </button>

          </div>

          {/* Carrinho vazio */}
          {cart.length === 0 ? (

            <div className="text-center py-16">

              <ShoppingCart
                className="w-24 h-24 text-gray-300 mx-auto mb-5"
              />

              <p className="text-gray-500 text-lg">
                Seu carrinho está vazio
              </p>

              <button
                onClick={onGoToMenu}
                className="mt-5 font-semibold hover:underline"
                style={{ color: '#E84910' }}
              >
                Ver Menu
              </button>

            </div>

          ) : (

            <>
              {/* Produtos */}
              <div className="space-y-4 mb-6">

                {cart.map((item) => (

                  <div
                    key={item.cartId}
                    className="bg-gray-50 p-4 rounded-xl"
                  >

                    <div className="flex justify-between items-start mb-3">

                      <div>
                        <h3
                          className="font-semibold"
                          style={{ color: '#1B365D' }}
                        >
                          {item.name}
                        </h3>

                        {item.addons.length > 0 && (
                          <p className="text-sm text-gray-600 mt-1">
                            +{' '}
                            {item.addons
                              .map((addon) => addon.name)
                              .join(', ')}
                          </p>
                        )}
                      </div>

                      <button
                        onClick={() =>
                          onRemove(item.cartId)
                        }
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>

                    </div>

                    <div className="flex justify-between items-center">

                      <div className="flex items-center gap-3">

                        <button
                          onClick={() =>
                            onUpdateQuantity(
                              item.cartId,
                              -1
                            )
                          }
                          className="w-8 h-8 rounded-full bg-white flex items-center justify-center"
                        >
                          <Minus className="w-4 h-4" />
                        </button>

                        <span className="font-semibold">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            onUpdateQuantity(
                              item.cartId,
                              1
                            )
                          }
                          className="w-8 h-8 rounded-full bg-white flex items-center justify-center"
                        >
                          <Plus className="w-4 h-4" />
                        </button>

                      </div>

                      <span
                        className="font-bold"
                        style={{ color: '#E84910' }}
                      >
                        R${' '}
                        {(
                          (item.price +
                            item.addonsTotal) *
                          item.quantity
                        ).toFixed(2)}
                      </span>

                    </div>

                  </div>

                ))}

              </div>

              {/* Totais */}
              <div className="border-t pt-6 mb-6">

                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">
                    Subtotal:
                  </span>

                  <span className="font-semibold">
                    R$ {cartTotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between mb-4">
                  <span className="text-gray-600">
                    Taxa de entrega:
                  </span>

                  <span className="font-semibold">
                    R$ {deliveryFee.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between text-xl font-bold border-t pt-4">

                  <span>Total:</span>

                  <span style={{ color: '#E84910' }}>
                    R$ {finalTotal.toFixed(2)}
                  </span>

                </div>

              </div>

              <button
                onClick={onCheckout}
                className="w-full text-white py-4 rounded-xl text-lg font-semibold hover:opacity-90 transition-opacity"
                style={{ backgroundColor: '#E84910' }}
              >
                Finalizar Pedido
              </button>

            </>

          )}

        </div>
      </aside>
    </div>
  );
}