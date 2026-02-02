"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HttpException = void 0;
class HttpException extends Error {
    status;
    message;
    constructor(status, message) {
        super(message);
        this.status = status;
        this.message = message;
    }
}
exports.HttpException = HttpException;
const errorMiddleware = (error, req, res, next) => {
    try {
        const status = error.status || 500;
        const message = error.message || 'Something went wrong';
        console.error(`[ERROR] [${req.method}] ${req.path} >> StatusCode:: ${status}, Message:: ${message}`);
        res.status(status).json({
            success: false,
            status,
            message,
            stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
        });
    }
    catch (error) {
        next(error);
    }
};
exports.default = errorMiddleware;
