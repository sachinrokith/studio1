'use client'

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from "@/hooks/use-toast";
import { submitOrder } from '@/lib/actions';
import type { Order, Product } from '@/lib/types';

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger, SheetFooter } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  company: z.string().optional(),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  phone: z.string().min(10, { message: 'Please enter a valid phone number.' }),
  shippingAddress: z.string().min(10, { message: 'Shipping address must be at least 10 characters.' }),
});

type OrderFormValues = z.infer<typeof formSchema>;

interface OrderFormSheetProps {
  order: Order;
  products: Product[];
  subtotal: number;
  disabled: boolean;
  onOrderSuccess: () => void;
}

export default function OrderFormSheet({ order, products, subtotal, disabled, onOrderSuccess }: OrderFormSheetProps) {
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  
  const form = useForm<OrderFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: '', company: '', email: '', phone: '', shippingAddress: '' },
  });

  const handleFormSubmit = async (data: OrderFormValues) => {
    const orderedItems = Object.values(order).map(item => {
      const product = products.find(p => p.id === item.productId)!;
      return { name: product.name, quantity: item.quantity };
    });

    try {
      const result = await submitOrder({ customerInfo: data, items: orderedItems, total: subtotal });
      if (result.success) {
        toast({ title: "Order Submitted!", description: "Thank you! We've received your order and will be in touch shortly." });
        onOrderSuccess();
        form.reset();
        setIsOpen(false);
      } else {
        throw new Error(result.message || 'An unknown error occurred');
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description: error instanceof Error ? error.message : "There was a problem submitting your order. Please try again.",
      });
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" size="lg" disabled={disabled}>
          Review & Place Order
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-lg flex flex-col p-0">
        <SheetHeader className="px-6 pt-6 pb-2">
          <SheetTitle className="text-2xl font-headline">Complete Your Order</SheetTitle>
          <SheetDescription>
            Enter your details below. We'll contact you to confirm payment and shipping.
          </SheetDescription>
        </SheetHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleFormSubmit)} className="flex flex-col flex-grow min-h-0">
            <ScrollArea className="flex-grow">
              <div className="space-y-4 px-6 py-4">
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="John Doe" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="company" render={({ field }) => (
                  <FormItem><FormLabel>Company (Optional)</FormLabel><FormControl><Input placeholder="The Cake Shop" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="email" render={({ field }) => (
                  <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" placeholder="you@example.com" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="phone" render={({ field }) => (
                  <FormItem><FormLabel>Phone</FormLabel><FormControl><Input type="tel" placeholder="(123) 456-7890" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="shippingAddress" render={({ field }) => (
                  <FormItem><FormLabel>Shipping Address</FormLabel><FormControl><Textarea placeholder="123 Sweet St, Pastryville, CA 12345" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
              </div>
            </ScrollArea>
            <SheetFooter className="p-6 bg-background border-t mt-auto">
                <Button type="submit" className="w-full" size="lg" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting ? 'Submitting...' : `Confirm Order ($${subtotal.toFixed(2)})`}
                </Button>
            </SheetFooter>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
}
