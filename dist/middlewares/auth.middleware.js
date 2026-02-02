"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminMiddleware = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const user_repository_1 = __importDefault(require("../repositories/user.repository"));
const error_middleware_1 = require("../middlewares/error.middleware");
const authMiddleware = async (req, res, next) => {
    try {
        const Authorization = req.header('Authorization')?.split('Bearer ')[1] || req.cookies?.Authorization;
        if (Authorization) {
            const secretKey = process.env.JWT_SECRET || 'secret';
            const verificationResponse = (await jsonwebtoken_1.default.verify(Authorization, secretKey));
            const userId = verificationResponse.id;
            const findUser = await user_repository_1.default.findById(userId);
            if (findUser) {
                req.user = findUser;
                next();
            }
            else {
                next(new error_middleware_1.HttpException(401, 'Wrong authentication token'));
            }
        }
        else {
            next(new error_middleware_1.HttpException(401, 'Authentication token missing'));
        }
    }
    catch (error) {
        next(new error_middleware_1.HttpException(401, 'Wrong authentication token'));
    }
};
const adminMiddleware = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    }
    else {
        next(new error_middleware_1.HttpException(403, 'Forbidden: Admin access required'));
    }
};
exports.adminMiddleware = adminMiddleware;
exports.default = authMiddleware;
