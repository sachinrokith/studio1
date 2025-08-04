'use server';

import * as z from 'zod';

const orderItemSchema = z.object({
  name: z.string(),
  quantity: z.number().positive(),
});

const customerInfoSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  company: z.string().optional(),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  phone: z.string().min(10, { message: 'Please enter a valid phone number.' }),
  shippingAddress: z.string().min(10, { message: 'Shipping address must be at least 10 characters.' }),
});

const orderPayloadSchema = z.object({
  customerInfo: customerInfoSchema,
  items: z.array(orderItemSchema),
  total: z.number(),
});

export async function submitOrder(payload: z.infer<typeof orderPayloadSchema>) {
  const validation = orderPayloadSchema.safeParse(payload);
  
  if (!validation.success) {
    console.error('Invalid order payload:', validation.error.flatten().fieldErrors);
    return { success: false, message: 'Invalid order data provided.' };
  }

  // In a real application, you would send an email, save to a database, etc.
  // For this example, we will just log it to the console.
  console.log('--- NEW WHOLESALE ORDER ---');
  console.log('Customer:', validation.data.customerInfo);
  console.log('Total: $', validation.data.total.toFixed(2));
  console.log('Items:');
  validation.data.items.forEach(item => {
    console.log(`- ${item.name} (x${item.quantity})`);
  });
  console.log('---------------------------');

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  return { success: true };
}
