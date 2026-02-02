import { z } from 'zod';

export const BookSchema = z.object({
    title: z.string().min(1, 'Title is required'),
    author: z.string().min(1, 'Author is required'),
    isbn: z.string().min(10, 'ISBN must be at least 10 characters'),
    category: z.string().min(1, 'Category is required'),
    price: z.number().min(0, 'Price must be 0 or more'),
    stock: z.number().int().min(0, 'Stock must be 0 or more'),
    publishedDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Published date must be in YYYY-MM-DD format'),
    description: z.string().optional()
});
