import { Router } from 'express';
import { Routes } from '../utils/route.interface';
import bookController from '../controllers/book.controller';
import validate from '../middlewares/validation.middleware';
import { BookSchema } from '../utils/validation';

class BookRoutes implements Routes {
    public path = '/api/books';
    public router = Router();

    constructor() {
        this.initializeRoutes();
    }

    private initializeRoutes() {
        // All routes are now public as per user request (Removed Auth)
        this.router.get(`${this.path}`, bookController.getBooks);
        this.router.get(`${this.path}/:id`, bookController.getBookById);
        this.router.post(`${this.path}`, validate(BookSchema), bookController.createBook);
        this.router.put(`${this.path}/:id`, validate(BookSchema.partial()), bookController.updateBook);
        this.router.delete(`${this.path}/:id`, bookController.deleteBook);
    }
}

export default BookRoutes;
