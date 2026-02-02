import { IBook } from '../models/book.model';
import bookRepository, { BookFilter } from '../repositories/book.repository';
import { HttpException } from '../middlewares/error.middleware';

class BookService {
    public async getAllBooks(filter: BookFilter) {
        return bookRepository.findWithFilters(filter);
    }

    public async getBookById(id: string): Promise<IBook> {
        const book = await bookRepository.findById(id);
        if (!book) throw new HttpException(404, 'Book not found');
        return book;
    }

    public async createBook(bookData: Partial<IBook>): Promise<IBook> {
        const existingBook = await bookRepository.findByIsbn(bookData.isbn!);
        if (existingBook) throw new HttpException(400, `Book with ISBN ${bookData.isbn} already exists`);

        // Ensure all required fields from IBook are present before sending to repo
        const newBookData = {
            title: bookData.title!,
            author: bookData.author!,
            isbn: bookData.isbn!,
            category: bookData.category!,
            price: bookData.price!,
            stock: bookData.stock!,
            publishedDate: bookData.publishedDate!,
            description: bookData.description,
        } as Omit<IBook, '_id' | 'createdAt' | 'updatedAt'>;

        return bookRepository.create(newBookData);
    }

    public async updateBook(id: string, bookData: Partial<IBook>): Promise<IBook> {
        const book = await bookRepository.update(id, bookData);
        if (!book) throw new HttpException(404, 'Book not found');
        return book;
    }

    public async deleteBook(id: string): Promise<void> {
        const book = await bookRepository.delete(id);
        if (!book) throw new HttpException(404, 'Book not found');
    }
}

export default new BookService();
