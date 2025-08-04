'use client';

import { useState } from 'react';
import { products } from '@/lib/products';
import type { Order, Product } from '@/lib/types';
import Header from '@/components/sweet-order/header';
import ProductCard from '@/components/sweet-order/product-card';
import OrderSummary from '@/components/sweet-order/order-summary';

export default function Home() {
  const [order, setOrder] = useState<Order>({});

  const handleQuantityChange = (productId: string, quantity: number) => {
    setOrder((prevOrder) => {
      const newOrder = { ...prevOrder };
      if (quantity > 0) {
        newOrder[productId] = { productId, quantity };
      } else {
        delete newOrder[productId];
      }
      return newOrder;
    });
  };

  const clearOrder = () => {
    setOrder({});
  }

  const groupedProducts = products.reduce((acc, product) => {
    const category = product.category;
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(product);
    return acc;
  }, {} as Record<Product['category'], Product[]>);

  return (
    <div className="min-h-screen w-full">
      <Header order={order} />
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          <div className="flex-grow w-full">
            {Object.entries(groupedProducts).map(([category, items]) => (
              <section key={category} className="mb-12">
                <h2 className="text-4xl font-headline font-bold mb-6 text-primary">{category}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                  {items.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      quantity={order[product.id]?.quantity || 0}
                      onQuantityChange={handleQuantityChange}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
          <aside className="w-full lg:w-96 lg:sticky lg:top-28 self-start">
            <OrderSummary order={order} products={products} onOrderSuccess={clearOrder} />
          </aside>
        </div>
      </main>
    </div>
  );
}
