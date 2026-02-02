"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const zod_1 = require("zod");
const error_middleware_1 = require("../middlewares/error.middleware");
const validate = (schema) => async (req, res, next) => {
    try {
        await schema.parseAsync(req.body);
        next();
    }
    catch (error) {
        if (error instanceof zod_1.ZodError) {
            const message = error.issues.map(i => i.message).join(', ');
            next(new error_middleware_1.HttpException(400, message));
        }
        else {
            next(error);
        }
    }
};
exports.default = validate;
