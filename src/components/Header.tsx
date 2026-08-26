export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  rating: number;
  category: string;
}

export interface Addon {
  id: number;
  name: string;
  price: number;
  icon: string;
}

export interface CartItem extends Product {
  cartId: number;
  quantity: number;
  addons: Addon[];
  addonsTotal: number;
}

export interface OrderData {
  name: string;
  phone: string;
  address: string;
  paymentMethod: string;
}

export const categories = [
  {
    id: 1,
    name: 'Burgers',
    icon: '🍔',
  },
  {
    id: 2,
    name: 'Pizza',
    icon: '🍕',
  },
  {
    id: 3,
    name: 'Sobremesas',
    icon: '🍰',
  },
  {
    id: 4,
    name: 'Bebidas',
    icon: '🥤',
  },
];

export const products: Product[] = [
  {
    id: 1,
    name: 'Hambúrguer Beef',
    description:
      'Hambúrguer, alface, tomate, cebola, cheddar e bacon',
    price: 25.00,
    image: 'https://placehold.co/600x400',
    rating: 4.9,
    category: 'Burgers',
  },
  {
    id: 2,
    name: 'Double Gourmet Burger',
    description:
      'Dois hambúrgueres, queijo duplo e molho especial',
    price: 32.00,
    image: 'https://placehold.co/600x400',
    rating: 4.8,
    category: 'Burgers',
  },
  {
    id: 3,
    name: 'Pizza Pepperoni',
    description:
      'Molho de tomate, pepperoni e mussarela',
    price: 45.00,
    image: 'https://placehold.co/600x400',
    rating: 4.7,
    category: 'Pizza',
  },
  {
    id: 4,
    name: 'Pizza Calabresa',
    description:
      'Calabresa, cebola, azeitona e mussarela',
    price: 42.00,
    image: 'https://placehold.co/600x400',
    rating: 4.6,
    category: 'Pizza',
  },
  {
    id: 5,
    name: 'Sobremesa de Morango',
    description:
      'Bolo de morango com creme',
    price: 18.00,
    image: 'https://placehold.co/600x400',
    rating: 4.9,
    category: 'Sobremesas',
  },
  {
    id: 6,
    name: 'Coca-Cola 350ml',
    description:
      'Lata gelada',
    price: 7.00,
    image: 'https://placehold.co/600x400',
    rating: 4.5,
    category: 'Bebidas',
  },
];

export const addons: Addon[] = [
  {
    id: 1,
    name: 'Batata Frita',
    price: 8.00,
    icon: '🍟',
  },
  {
    id: 2,
    name: 'Coca-Cola',
    price: 7.00,
    icon: '🥤',
  },
  {
    id: 3,
    name: 'Molho Especial',
    price: 5.00,
    icon: '🥫',
  },
];