const API_URL =
  import.meta.env.VITE_API_URL ||
  'http://localhost:8080/api';

export async function getProducts() {
  const response = await fetch(
    `${API_URL}/products`
  );

  if (!response.ok) {
    throw new Error(
      'Erro ao buscar produtos.'
    );
  }

  return response.json();
}

export async function createOrder(order: unknown) {
  const response = await fetch(
    `${API_URL}/orders`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(order),
    }
  );

  if (!response.ok) {
    throw new Error(
      'Erro ao criar pedido.'
    );
  }

  return response.json();
}