import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';
import { HttpException } from '../middlewares/error.middleware';

const validate = (schema: ZodSchema) => async (req: Request, res: Response, next: NextFunction) => {
    try {
        await schema.parseAsync(req.body);
        next();
    } catch (error) {
        if (error instanceof ZodError) {
            const message = error.issues.map(i => i.message).join(', ');
            next(new HttpException(400, message));
        } else {
            next(error);
        }
    }
};

export default validate;
