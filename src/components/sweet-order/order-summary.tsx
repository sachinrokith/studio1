'use client'

import { useMemo } from 'react';
import type { Order, Product } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import OrderFormSheet from './order-form-sheet';
import { ScrollArea } from '../ui/scroll-area';

type OrderSummaryProps = {
  order: Order;
  products: Product[];
  onOrderSuccess: () => void;
};

export default function OrderSummary({ order, products, onOrderSuccess }: OrderSummaryProps) {
  const orderedItems = useMemo(() => {
    return Object.values(order)
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        return {
          ...product,
          quantity: item.quantity,
          totalPrice: product.price * item.quantity,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null)
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [order, products]);

  const subtotal = useMemo(() => {
    return orderedItems.reduce((sum, item) => sum + item.totalPrice, 0);
  }, [orderedItems]);

  const isEmpty = orderedItems.length === 0;

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl font-headline">Your Order</CardTitle>
        <CardDescription>Review items before placing order.</CardDescription>
      </CardHeader>
      <CardContent>
        {isEmpty ? (
          <p className="text-muted-foreground text-center py-8">Add items to get started.</p>
        ) : (
          <div className="space-y-4">
            <ScrollArea className="h-64 pr-4">
              <div className='space-y-4'>
                {orderedItems.map((item) => (
                  <div key={item.id} className="flex justify-between items-center text-sm">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-mono font-medium">${item.totalPrice.toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <Separator />
            <div className="flex justify-between items-center font-bold text-lg">
              <p>Subtotal</p>
              <p className="font-mono">${subtotal.toFixed(2)}</p>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <OrderFormSheet
          order={order}
          products={products}
          subtotal={subtotal}
          disabled={isEmpty}
          onOrderSuccess={onOrderSuccess}
        />
      </CardFooter>
    </Card>
  );
}
