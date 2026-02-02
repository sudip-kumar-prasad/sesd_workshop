import 'dotenv/config';
import App from './app';
import BookRoutes from './routes/book.routes';

const start = async () => {
    // Database connection removed as per user request (In-Memory Storage used)

    // Initialize Application with Book routes (Auth routes removed)
    const app = new App([
        new BookRoutes()
    ]);

    app.listen();
};

start();
