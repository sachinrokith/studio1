import type { Order } from '@/lib/types';
import { ShoppingCart } from 'lucide-react';

type HeaderProps = {
  order: Order;
};

export default function Header({ order }: HeaderProps) {
  const totalItems = Object.values(order).reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="bg-card/80 backdrop-blur-sm sticky top-0 z-40 border-b">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <h1 className="text-3xl font-headline font-bold text-primary tracking-wider">
          SweetOrder
        </h1>
        <div className="flex items-center gap-2 text-primary">
          <ShoppingCart className="h-6 w-6" />
          <span className="font-bold text-lg">{totalItems}</span>
        </div>
      </div>
    </header>
  );
}
