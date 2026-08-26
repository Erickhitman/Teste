import {
  MapPin,
  Clock,
} from 'lucide-react';

import type {
  CartItem,
  OrderData,
} from '../data/mockData';

interface CheckoutPageProps {
  cart: CartItem[];
  cartTotal: number;
  deliveryFee: number;
  finalTotal: number;
  orderStep: number;
  setOrderStep: (step: number) => void;
  orderData: OrderData;
  setOrderData: (
    data: OrderData
  ) => void;
  onCheckout: () => void;
}

export default function CheckoutPage({
  cart,
  cartTotal,
  deliveryFee,
  finalTotal,
  orderStep,
  setOrderStep,
  orderData,
  setOrderData,
  onCheckout,
}: CheckoutPageProps) {

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

      <h1
        className="text-4xl font-bold mb-10"
        style={{ color: '#1B365D' }}
      >
        Finalizar Pedido
      </h1>

      {/* PROGRESSO */}
      <div className="flex items-center mb-12">

        {[1, 2, 3].map((step) => (

          <div
            key={step}
            className="flex items-center flex-1"
          >

            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${
                step <= orderStep
                  ? 'text-white'
                  : 'bg-gray-200 text-gray-500'
              }`}
              style={
                step <= orderStep
                  ? { backgroundColor: '#E84910' }
                  : undefined
              }
            >
              {step}
            </div>

            {step < 3 && (
              <div
                className="flex-1 h-1 mx-4 bg-gray-200"
              />
            )}

          </div>

        ))}

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* FORM */}
        <div className="lg:col-span-2">

          {/* ETAPA 1 */}
          {orderStep === 1 && (

            <div className="bg-white p-8 rounded-2xl shadow-lg">

              <h2 className="text-2xl font-bold mb-6">
                Dados de Entrega
              </h2>

              <div className="space-y-5">

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Nome completo
                  </label>

                  <input
                    type="text"
                    value={orderData.name}
                    onChange={(e) =>
                      setOrderData({
                        ...orderData,
                        name: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-[#E84910]"
                    placeholder="Seu nome"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Telefone
                  </label>

                  <input
                    type="tel"
                    value={orderData.phone}
                    onChange={(e) =>
                      setOrderData({
                        ...orderData,
                        phone: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-[#E84910]"
                    placeholder="(00) 00000-0000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Endereço completo
                  </label>

                  <textarea
                    value={orderData.address}
                    onChange={(e) =>
                      setOrderData({
                        ...orderData,
                        address: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-[#E84910]"
                    rows={3}
                    placeholder="Rua, número, bairro, complemento"
                  />
                </div>

                <button
                  onClick={() => {
                    if (
                      !orderData.name ||
                      !orderData.phone ||
                      !orderData.address
                    ) {
                      alert(
                        'Preencha todos os dados de entrega.'
                      );
                      return;
                    }

                    setOrderStep(2);
                  }}
                  className="w-full text-white py-4 rounded-xl text-lg font-semibold"
                  style={{ backgroundColor: '#E84910' }}
                >
                  Continuar
                </button>

              </div>

            </div>
          )}

          {/* ETAPA 2 */}
          {orderStep === 2 && (

            <div className="bg-white p-8 rounded-2xl shadow-lg">

              <h2 className="text-2xl font-bold mb-6">
                Forma de Pagamento
              </h2>

              <div className="space-y-4">

                {[
                  {
                    id: 'credit',
                    name: 'Cartão de Crédito',
                    icon: '💳',
                  },
                  {
                    id: 'debit',
                    name: 'Cartão de Débito',
                    icon: '💳',
                  },
                  {
                    id: 'cash',
                    name: 'Dinheiro',
                    icon: '💵',
                  },
                  {
                    id: 'pix',
                    name: 'PIX',
                    icon: '⚡',
                  },
                ].map((method) => (

                  <label
                    key={method.id}
                    className="flex items-center p-4 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-[#E84910]"
                  >

                    <input
                      type="radio"
                      name="payment"
                      value={method.id}
                      checked={
                        orderData.paymentMethod ===
                        method.id
                      }
                      onChange={(e) =>
                        setOrderData({
                          ...orderData,
                          paymentMethod:
                            e.target.value,
                        })
                      }
                      className="accent-[#E84910]"
                    />

                    <span className="ml-4 text-2xl">
                      {method.icon}
                    </span>

                    <span className="ml-4 font-medium">
                      {method.name}
                    </span>

                  </label>

                ))}

                <div className="flex gap-4 pt-4">

                  <button
                    onClick={() => setOrderStep(1)}
                    className="flex-1 bg-gray-200 py-4 rounded-xl font-semibold"
                  >
                    Voltar
                  </button>

                  <button
                    onClick={() => setOrderStep(3)}
                    className="flex-1 text-white py-4 rounded-xl font-semibold"
                    style={{ backgroundColor: '#E84910' }}
                  >
                    Continuar
                  </button>

                </div>

              </div>

            </div>
          )}

          {/* ETAPA 3 */}
          {orderStep === 3 && (

            <div className="bg-white p-8 rounded-2xl shadow-lg">

              <h2 className="text-2xl font-bold mb-6">
                Resumo do Pedido
              </h2>

              <div className="space-y-4 mb-6">

                {cart.map((item) => (

                  <div
                    key={item.cartId}
                    className="flex justify-between py-3 border-b"
                  >

                    <div>

                      <p className="font-semibold">
                        {item.quantity}x {item.name}
                      </p>

                      {item.addons.length > 0 && (
                        <p className="text-sm text-gray-600">
                          +{' '}
                          {item.addons
                            .map(
                              (addon) =>
                                addon.name
                            )
                            .join(', ')}
                        </p>
                      )}

                    </div>

                    <span className="font-semibold">
                      R${' '}
                      {(
                        (item.price +
                          item.addonsTotal) *
                        item.quantity
                      ).toFixed(2)}
                    </span>

                  </div>

                ))}

              </div>

              <div className="border-t pt-4 space-y-2">

                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>
                    R$ {cartTotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Taxa de entrega:</span>
                  <span>
                    R$ {deliveryFee.toFixed(2)}
                  </span>
                </div>

                <div
                  className="flex justify-between text-xl font-bold pt-3"
                  style={{ color: '#E84910' }}
                >
                  <span>Total:</span>
                  <span>
                    R$ {finalTotal.toFixed(2)}
                  </span>
                </div>

              </div>

              <div className="flex gap-4 mt-6">

                <button
                  onClick={() => setOrderStep(2)}
                  className="flex-1 bg-gray-200 py-4 rounded-xl font-semibold"
                >
                  Voltar
                </button>

                <button
                  onClick={onCheckout}
                  className="flex-1 text-white py-4 rounded-xl font-semibold"
                  style={{ backgroundColor: '#E84910' }}
                >
                  Confirmar Pedido
                </button>

              </div>

            </div>
          )}

        </div>

        {/* RESUMO LATERAL */}
        <aside
          className="p-6 rounded-2xl h-fit"
          style={{ backgroundColor: '#FFF4EF' }}
        >

          <h3
            className="text-xl font-bold mb-5"
            style={{ color: '#1B365D' }}
          >
            Resumo
          </h3>

          <div className="space-y-4">

            <div className="flex items-start">

              <MapPin
                className="w-5 h-5 mr-2"
                style={{ color: '#E84910' }}
              />

              <span className="text-sm">
                {orderData.address ||
                  'Endereço não informado'}
              </span>

            </div>

            <div className="flex items-center">

              <Clock
                className="w-5 h-5 mr-2"
                style={{ color: '#E84910' }}
              />

              <span className="text-sm">
                30–40 min
              </span>

            </div>

          </div>

          <div className="border-t mt-5 pt-5">

            <div className="flex justify-between text-lg font-bold">

              <span>Total:</span>

              <span style={{ color: '#E84910' }}>
                R$ {finalTotal.toFixed(2)}
              </span>

            </div>

          </div>

        </aside>

      </div>
    </main>
  );
}