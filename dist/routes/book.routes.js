"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const book_controller_1 = __importDefault(require("../controllers/book.controller"));
const validation_middleware_1 = __importDefault(require("../middlewares/validation.middleware"));
const validation_1 = require("../utils/validation");
class BookRoutes {
    path = '/api/books';
    router = (0, express_1.Router)();
    constructor() {
        this.initializeRoutes();
    }
    initializeRoutes() {
        // All routes are now public as per user request (Removed Auth)
        this.router.get(`${this.path}`, book_controller_1.default.getBooks);
        this.router.get(`${this.path}/:id`, book_controller_1.default.getBookById);
        this.router.post(`${this.path}`, (0, validation_middleware_1.default)(validation_1.BookSchema), book_controller_1.default.createBook);
        this.router.put(`${this.path}/:id`, (0, validation_middleware_1.default)(validation_1.BookSchema.partial()), book_controller_1.default.updateBook);
        this.router.delete(`${this.path}/:id`, book_controller_1.default.deleteBook);
    }
}
exports.default = BookRoutes;
