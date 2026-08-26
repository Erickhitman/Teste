import { useState } from 'react';

import Header from './components/Header';
import Footer from './components/Footer';
import CartSidebar from './components/CartSidebar';

import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import ProductPage from './pages/ProductPage';
import HowItWorksPage from './pages/HowItWorksPage';
import CheckoutPage from './pages/CheckoutPage';

import type {
  Product,
  Addon,
  CartItem,
  OrderData,
} from './data/mockData';

export default function App() {

  const [currentPage, setCurrentPage] =
    useState('home');

  const [cart, setCart] =
    useState<CartItem[]>([]);

  const [selectedProduct, setSelectedProduct] =
    useState<Product | null>(null);

  const [selectedCategory, setSelectedCategory] =
    useState('Todos');

  const [showCart, setShowCart] =
    useState(false);

  const [orderStep, setOrderStep] =
    useState(1);

  const [orderData, setOrderData] =
    useState<OrderData>({
      name: '',
      phone: '',
      address: '',
      paymentMethod: 'credit',
    });

  // =========================
  // CARRINHO
  // =========================

  const addToCart = (
    product: Product,
    quantity = 1,
    selectedAddons: Addon[] = []
  ) => {

    const cartItem: CartItem = {
      ...product,
      cartId: Date.now(),
      quantity,
      addons: selectedAddons,
      addonsTotal:
        selectedAddons.reduce(
          (sum, addon) =>
            sum + addon.price,
          0
        ),
    };

    setCart((currentCart) => [
      ...currentCart,
      cartItem,
    ]);

    setShowCart(true);
  };

  const removeFromCart = (
    cartId: number
  ) => {

    setCart((currentCart) =>
      currentCart.filter(
        (item) =>
          item.cartId !== cartId
      )
    );
  };

  const updateQuantity = (
    cartId: number,
    delta: number
  ) => {

    setCart((currentCart) =>
      currentCart.map((item) => {

        if (item.cartId === cartId) {

          return {
            ...item,
            quantity: Math.max(
              1,
              item.quantity + delta
            ),
          };
        }

        return item;
      })
    );
  };

  // =========================
  // TOTAIS
  // =========================

  const cartTotal = cart.reduce(
    (sum, item) =>
      sum +
      (item.price +
        item.addonsTotal) *
        item.quantity,
    0
  );

  const deliveryFee = 5;

  const finalTotal =
    cartTotal + deliveryFee;

  const cartItemsCount =
    cart.reduce(
      (sum, item) =>
        sum + item.quantity,
      0
    );

  // =========================
  // PRODUTO
  // =========================

  const openProduct = (
    product: Product
  ) => {

    setSelectedProduct(product);
    setCurrentPage('product');
  };

  // =========================
  // CHECKOUT
  // =========================

  const handleCheckout = () => {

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

    alert(
      `Pedido confirmado!\n\n` +
      `Total: R$ ${finalTotal.toFixed(2)}\n` +
      `Entrega em: ${orderData.address}`
    );

    setCart([]);

    setCurrentPage('home');

    setShowCart(false);

    setOrderStep(1);

    setOrderData({
      name: '',
      phone: '',
      address: '',
      paymentMethod: 'credit',
    });
  };

  // =========================
  // APP
  // =========================

  return (
    <div className="min-h-screen bg-gray-50">

      <Header
        currentPage={currentPage}
        cartItemsCount={cartItemsCount}
        onNavigate={setCurrentPage}
        onOpenCart={() =>
          setShowCart(true)
        }
      />

      {currentPage === 'home' && (
        <HomePage
          onNavigate={setCurrentPage}
          onSelectCategory={(category) => {
            setSelectedCategory(category);
            setCurrentPage('menu');
          }}
          onProductPress={openProduct}
        />
      )}

      {currentPage === 'menu' && (
        <MenuPage
          selectedCategory={
            selectedCategory
          }
          onCategoryChange={
            setSelectedCategory
          }
          onProductPress={
            openProduct
          }
        />
      )}

      {currentPage === 'product' &&
        selectedProduct && (
          <ProductPage
            product={selectedProduct}
            onBack={() =>
              setCurrentPage('menu')
            }
            onAddToCart={addToCart}
          />
        )}

      {currentPage ===
        'how-it-works' && (
        <HowItWorksPage />
      )}

      {currentPage === 'checkout' && (
        <CheckoutPage
          cart={cart}
          cartTotal={cartTotal}
          deliveryFee={deliveryFee}
          finalTotal={finalTotal}
          orderStep={orderStep}
          setOrderStep={setOrderStep}
          orderData={orderData}
          setOrderData={setOrderData}
          onCheckout={handleCheckout}
        />
      )}

      <CartSidebar
        showCart={showCart}
        cart={cart}
        cartItemsCount={
          cartItemsCount
        }
        cartTotal={cartTotal}
        deliveryFee={deliveryFee}
        finalTotal={finalTotal}
        onClose={() =>
          setShowCart(false)
        }
        onRemove={
          removeFromCart
        }
        onUpdateQuantity={
          updateQuantity
        }
        onGoToMenu={() => {
          setShowCart(false);
          setCurrentPage('menu');
        }}
        onCheckout={() => {
          setShowCart(false);
          setOrderStep(1);
          setCurrentPage('checkout');
        }}
      />

      <Footer
        onNavigate={setCurrentPage}
      />

    </div>
  );
}