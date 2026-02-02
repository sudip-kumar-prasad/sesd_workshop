export interface IBook {
    _id: string;
    title: string;
    author: string;
    isbn: string;
    category: string;
    price: number;
    stock: number;
    publishedDate: string;
    description?: string;
    createdAt: Date;
    updatedAt: Date;
}
