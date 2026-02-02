"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const book_repository_1 = __importDefault(require("../repositories/book.repository"));
const error_middleware_1 = require("../middlewares/error.middleware");
class BookService {
    async getAllBooks(filter) {
        return book_repository_1.default.findWithFilters(filter);
    }
    async getBookById(id) {
        const book = await book_repository_1.default.findById(id);
        if (!book)
            throw new error_middleware_1.HttpException(404, 'Book not found');
        return book;
    }
    async createBook(bookData) {
        const existingBook = await book_repository_1.default.findByIsbn(bookData.isbn);
        if (existingBook)
            throw new error_middleware_1.HttpException(400, `Book with ISBN ${bookData.isbn} already exists`);
        // Ensure all required fields from IBook are present before sending to repo
        const newBookData = {
            title: bookData.title,
            author: bookData.author,
            isbn: bookData.isbn,
            category: bookData.category,
            price: bookData.price,
            stock: bookData.stock,
            publishedDate: bookData.publishedDate,
            description: bookData.description,
        };
        return book_repository_1.default.create(newBookData);
    }
    async updateBook(id, bookData) {
        const book = await book_repository_1.default.update(id, bookData);
        if (!book)
            throw new error_middleware_1.HttpException(404, 'Book not found');
        return book;
    }
    async deleteBook(id) {
        const book = await book_repository_1.default.delete(id);
        if (!book)
            throw new error_middleware_1.HttpException(404, 'Book not found');
    }
}
exports.default = new BookService();
