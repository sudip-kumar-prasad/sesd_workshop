"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookSchema = void 0;
const zod_1 = require("zod");
exports.BookSchema = zod_1.z.object({
    title: zod_1.z.string().min(1, 'Title is required'),
    author: zod_1.z.string().min(1, 'Author is required'),
    isbn: zod_1.z.string().min(10, 'ISBN must be at least 10 characters'),
    category: zod_1.z.string().min(1, 'Category is required'),
    price: zod_1.z.number().min(0, 'Price must be 0 or more'),
    stock: zod_1.z.number().int().min(0, 'Stock must be 0 or more'),
    publishedDate: zod_1.z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Published date must be in YYYY-MM-DD format'),
    description: zod_1.z.string().optional()
});
