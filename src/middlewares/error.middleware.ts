import { Request, Response, NextFunction } from 'express';

export class HttpException extends Error {
    public status: number;
    public message: string;

    constructor(status: number, message: string) {
        super(message);
        this.status = status;
        this.message = message;
    }
}

const errorMiddleware = (error: HttpException, req: Request, res: Response, next: NextFunction) => {
    try {
        const status: number = error.status || 500;
        const message: string = error.message || 'Something went wrong';

        console.error(`[ERROR] [${req.method}] ${req.path} >> StatusCode:: ${status}, Message:: ${message}`);

        res.status(status).json({
            success: false,
            status,
            message,
            stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
        });
    } catch (error) {
        next(error);
    }
};

export default errorMiddleware;
