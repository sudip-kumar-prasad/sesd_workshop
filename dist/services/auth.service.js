"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const user_repository_1 = __importDefault(require("../repositories/user.repository"));
const error_middleware_1 = require("../middlewares/error.middleware");
class AuthService {
    async register(userData) {
        const existingUser = await user_repository_1.default.findByEmail(userData.email);
        if (existingUser)
            throw new error_middleware_1.HttpException(400, 'User already exists');
        // Manual password hashing since Mongoose hooks are gone
        const salt = await bcryptjs_1.default.genSalt(10);
        const passwordHash = await bcryptjs_1.default.hash(userData.password, salt);
        const user = await user_repository_1.default.create({
            ...userData,
            password: passwordHash
        });
        const token = this.createToken(user);
        return { user, token };
    }
    async login(userData) {
        const user = await user_repository_1.default.findByEmail(userData.email);
        if (!user)
            throw new error_middleware_1.HttpException(401, 'Invalid credentials');
        const isPasswordMatching = await bcryptjs_1.default.compare(userData.password, user.password);
        if (!isPasswordMatching)
            throw new error_middleware_1.HttpException(401, 'Invalid credentials');
        const token = this.createToken(user);
        return { user, token };
    }
    createToken(user) {
        const secretKey = process.env.JWT_SECRET || 'secret';
        const expiresIn = (process.env.JWT_EXPIRE || '24h');
        return jsonwebtoken_1.default.sign({ id: user._id, role: user.role }, secretKey, { expiresIn });
    }
}
exports.default = new AuthService();
