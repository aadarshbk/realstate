import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const addFavouriteSchema = z.object({
  propertyId: z.string().min(1, 'Property ID is required'),
  propertyName: z.string().min(1, 'Property name is required'),
  propertyAddress: z.string().min(1, 'Property address is required'),
  propertyPrice: z.number().positive('Price must be positive'),
});

export const removeFavouriteSchema = z.object({
  propertyId: z.string().min(1, 'Property ID is required'),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type AddFavouriteInput = z.infer<typeof addFavouriteSchema>;
export type RemoveFavouriteInput = z.infer<typeof removeFavouriteSchema>;
