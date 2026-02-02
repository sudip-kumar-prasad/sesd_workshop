"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = __importDefault(require("../controllers/auth.controller"));
const validation_middleware_1 = __importDefault(require("../middlewares/validation.middleware"));
const validation_1 = require("../utils/validation");
class AuthRoutes {
    path = '/api/auth';
    router = (0, express_1.Router)();
    constructor() {
        this.initializeRoutes();
    }
    initializeRoutes() {
        this.router.post(`${this.path}/register`, (0, validation_middleware_1.default)(validation_1.RegisterSchema), auth_controller_1.default.register);
        this.router.post(`${this.path}/login`, (0, validation_middleware_1.default)(validation_1.LoginSchema), auth_controller_1.default.login);
    }
}
exports.default = AuthRoutes;
