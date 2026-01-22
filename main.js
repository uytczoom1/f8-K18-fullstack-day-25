const products = [
  { id: 1, name: 'iPhone', price: 2000 },
  { id: 2, name: 'Samsung', price: 1500 },
  { id: 3, name: 'Xiaomi', price: 1000 },
  { id: 4, name: 'Oppo', price: 1200 }
]

const orders = [
  {
    id: 1,
    items: [
      { productId: 1, quantity: 2 },
      { productId: 2, quantity: 1 }
    ]
  },
  {
    id: 2,
    items: [
      { productId: 1, quantity: 1 },
      { productId: 3, quantity: 3 }
    ]
  },
  {
    id: 3,
    items: [
      { productId: 2, quantity: 2 },
      { productId: 4, quantity: 1 }
    ]
  }
]

function getBestProduct(products, orders) {
  const productMap = {};
  for (const product of products) {
    productMap[product.id] = product;
  }

  const revenueMap = {};

  for (const order of orders) {
    for (const item of order.items) {
      const { productId, quantity } = item;
      const product = productMap[productId];
      const price = product.price;

      const revenue = price * quantity;

      if (!revenueMap[productId]) {
        revenueMap[productId] = 0;
      }

      revenueMap[productId] += revenue;
    }
  }

  let maxRevenue = 0;
  let bestProduct = null;

  for (const productId in revenueMap) {
    if (maxRevenue < revenueMap[productId]) {
      maxRevenue = revenueMap[productId];
      bestProduct = productId;
    }
  }

  return bestProduct;
}

console.log(getBestProduct(products, orders));
