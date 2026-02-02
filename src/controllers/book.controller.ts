import { Request, Response, NextFunction } from 'express';
import bookService from '../services/book.service';

class BookController {
    public getBooks = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const filter = {
                search: req.query.search as string,
                category: req.query.category as string,
                minPrice: req.query.minPrice ? Number(req.query.minPrice) : undefined,
                maxPrice: req.query.maxPrice ? Number(req.query.maxPrice) : undefined,
                page: req.query.page ? Number(req.query.page) : 1,
                limit: req.query.limit ? Number(req.query.limit) : 10,
                sortBy: req.query.sortBy as string,
                sortOrder: req.query.sortOrder as 'asc' | 'desc'
            };

            const data = await bookService.getAllBooks(filter);
            res.status(200).json({ success: true, data });
        } catch (error) {
            next(error);
        }
    };

    public getBookById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await bookService.getBookById(req.params.id as string);
            res.status(200).json({ success: true, data });
        } catch (error) {
            next(error);
        }
    };

    public createBook = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await bookService.createBook(req.body);
            res.status(201).json({ success: true, data });
        } catch (error) {
            next(error);
        }
    };

    public updateBook = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await bookService.updateBook(req.params.id as string, req.body);
            res.status(200).json({ success: true, data });
        } catch (error) {
            next(error);
        }
    };

    public deleteBook = async (req: Request, res: Response, next: NextFunction) => {
        try {
            await bookService.deleteBook(req.params.id as string);
            res.status(200).json({ success: true, message: 'Book deleted successfully' });
        } catch (error) {
            next(error);
        }
    };
}

export default new BookController();
