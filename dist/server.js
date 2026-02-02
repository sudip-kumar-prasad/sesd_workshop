"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const app_1 = __importDefault(require("./app"));
const book_routes_1 = __importDefault(require("./routes/book.routes"));
const start = async () => {
    // Database connection removed as per user request (In-Memory Storage used)
    // Initialize Application with Book routes (Auth routes removed)
    const app = new app_1.default([
        new book_routes_1.default()
    ]);
    app.listen();
};
start();
