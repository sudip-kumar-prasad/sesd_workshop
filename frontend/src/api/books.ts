import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5001/api',
});

export interface Book {
    _id: string;
    title: string;
    author: string;
    isbn: string;
    category: string;
    price: number;
    stock: number;
    publishedDate: string;
    description?: string;
    createdAt: string;
    updatedAt: string;
}

export interface BookResponse {
    success: boolean;
    data: {
        items: Book[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
    message?: string;
}

export const booksApi = {
    getAll: (params: any) => api.get<BookResponse>('/books', { params }).then(res => res.data),
    getById: (id: string) => api.get<{ success: boolean; data: Book }>(`/books/${id}`).then(res => res.data),
    create: (book: Partial<Book>) => api.post<{ success: boolean; data: Book }>('/books', book).then(res => res.data),
    update: (id: string, book: Partial<Book>) => api.put<{ success: boolean; data: Book }>(`/books/${id}`, book).then(res => res.data),
    delete: (id: string) => api.delete<{ success: boolean; message: string }>(`/books/${id}`).then(res => res.data),
};
