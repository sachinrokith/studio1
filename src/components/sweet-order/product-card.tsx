
'use client';

import Image from 'next/image';
import { Plus, Minus } from 'lucide-react';
import type { Product } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useEffect, useState } from 'react';

type ProductCardProps = {
  product: Product;
  quantity: number;
  onQuantityChange: (productId: string, quantity: number) => void;
};

export default function ProductCard({ product, quantity, onQuantityChange }: ProductCardProps) {
  const [inputValue, setInputValue] = useState(quantity.toString());
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    setInputValue(quantity.toString());
  }, [quantity]);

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
    setInputValue(value);
    const numValue = parseInt(value, 10);
    if (!isNaN(numValue) && numValue >= 0) {
      onQuantityChange(product.id, numValue);
    } else if (value === '') {
      onQuantityChange(product.id, 0);
    }
  };
  
  const handleBlur = () => {
    // If the input is empty or invalid, reset it to the canonical quantity value.
    if (inputValue === '' || isNaN(parseInt(inputValue,10))) {
        setInputValue(quantity.toString());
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
          {isClient ? (
            <Input
              type="text" // Use text type to allow empty string without it becoming 0
              inputMode="numeric" // Provides numeric keyboard on mobile
              pattern="[0-9]*"
              className="w-16 text-center h-9"
              value={inputValue}
              onChange={handleInputChange}
              onBlur={handleBlur}
              min="0"
            />
          ) : (
             <Input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              className="w-16 text-center h-9"
              value={quantity}
              readOnly
              min="0"
            />
          )}
          <Button variant="outline" size="icon" className="h-9 w-9" onClick={handleIncrement}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}

