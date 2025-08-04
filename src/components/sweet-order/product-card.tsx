
'use client';

import Image from 'next/image';
import { Plus, Minus } from 'lucide-react';
import type { Product } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState, useEffect } from 'react';

type ProductCardProps = {
  product: Product;
  quantity: number;
  onQuantityChange: (productId: string, quantity: number) => void;
};

export default function ProductCard({ product, quantity, onQuantityChange }: ProductCardProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleIncrement = () => {
    onQuantityChange(product.id, quantity + 1);
  };

  const handleDecrement = () => {
    if (quantity > 0) {
      onQuantityChange(product.id, quantity - 1);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const numValue = parseInt(value, 10);
    if (value === '') {
        onQuantityChange(product.id, 0);
    } else if (!isNaN(numValue) && numValue >= 0) {
      onQuantityChange(product.id, numValue);
    }
  };

  return (
    <Card className="overflow-hidden shadow-lg hover:shadow-primary/20 hover:scale-[1.02] transition-all duration-300 flex flex-col">
      <CardHeader className="p-0">
        <div className="aspect-square relative">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            data-ai-hint={product.aiHint}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </CardHeader>
      <CardContent className="p-6 flex-grow">
        <CardTitle className="font-headline text-xl mb-2">{product.name}</CardTitle>
        <CardDescription>{product.description}</CardDescription>
      </CardContent>
      <CardFooter className="bg-muted/50 p-6 flex items-center justify-between gap-4">
        <p className="text-lg font-bold text-primary">${product.price.toFixed(2)}</p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" className="h-9 w-9" onClick={handleDecrement} disabled={quantity <= 0}>
            <Minus className="h-4 w-4" />
          </Button>
            {isMounted ? (
              <Input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                className="w-16 text-center h-9"
                value={quantity > 0 ? quantity : ''}
                onChange={handleInputChange}
                onBlur={(e) => {
                    if(e.target.value === '') {
                        onQuantityChange(product.id, 0);
                    }
                }}
                placeholder="0"
                min="0"
              />
            ) : (
              <div className="w-16 h-9 flex items-center justify-center text-center">{quantity}</div>
            )}
          <Button variant="outline" size="icon" className="h-9 w-9" onClick={handleIncrement}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
