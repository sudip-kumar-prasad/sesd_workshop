"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const auth_service_1 = __importDefault(require("../services/auth.service"));
class AuthController {
    register = async (req, res, next) => {
        try {
            const data = await auth_service_1.default.register(req.body);
            res.status(201).json({ success: true, data });
        }
        catch (error) {
            next(error);
        }
    };
    login = async (req, res, next) => {
        try {
            const data = await auth_service_1.default.login(req.body);
            res.status(200).json({ success: true, data });
        }
        catch (error) {
            next(error);
        }
    };
}
exports.default = new AuthController();
