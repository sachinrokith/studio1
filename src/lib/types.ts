export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'Cookies' | 'Cakes' | 'Puff Pastries';
  aiHint: string;
};

export type OrderItem = {
  productId: string;
  quantity: number;
};

export type Order = {
  [productId: string]: OrderItem;
};
