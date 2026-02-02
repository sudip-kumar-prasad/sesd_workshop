"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const book_service_1 = __importDefault(require("../services/book.service"));
class BookController {
    getBooks = async (req, res, next) => {
        try {
            const filter = {
                search: req.query.search,
                category: req.query.category,
                minPrice: req.query.minPrice ? Number(req.query.minPrice) : undefined,
                maxPrice: req.query.maxPrice ? Number(req.query.maxPrice) : undefined,
                page: req.query.page ? Number(req.query.page) : 1,
                limit: req.query.limit ? Number(req.query.limit) : 10,
                sortBy: req.query.sortBy,
                sortOrder: req.query.sortOrder
            };
            const data = await book_service_1.default.getAllBooks(filter);
            res.status(200).json({ success: true, data });
        }
        catch (error) {
            next(error);
        }
    };
    getBookById = async (req, res, next) => {
        try {
            const data = await book_service_1.default.getBookById(req.params.id);
            res.status(200).json({ success: true, data });
        }
        catch (error) {
            next(error);
        }
    };
    createBook = async (req, res, next) => {
        try {
            const data = await book_service_1.default.createBook(req.body);
            res.status(201).json({ success: true, data });
        }
        catch (error) {
            next(error);
        }
    };
    updateBook = async (req, res, next) => {
        try {
            const data = await book_service_1.default.updateBook(req.params.id, req.body);
            res.status(200).json({ success: true, data });
        }
        catch (error) {
            next(error);
        }
    };
    deleteBook = async (req, res, next) => {
        try {
            await book_service_1.default.deleteBook(req.params.id);
            res.status(200).json({ success: true, message: 'Book deleted successfully' });
        }
        catch (error) {
            next(error);
        }
    };
}
exports.default = new BookController();
