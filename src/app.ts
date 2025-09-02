import express, { NextFunction, Request, Response } from 'express';
import userRoutes from './routes/UserRoutes';
import { createConnection } from 'typeorm';
import { HttpMessage } from './messages/HttpMessage';

const app = express();

app.use(express.json());

app.use('/users', userRoutes);

// Обработка ошибок
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
    if (err instanceof HttpMessage) {
        return res.status(err.statusCode).json({ error: err.message });
    }
    console.error(err);
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});
export default app;