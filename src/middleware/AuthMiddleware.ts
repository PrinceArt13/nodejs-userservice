import { Response, NextFunction } from 'express';
import { HttpMessage } from '../messages/HttpMessage';
import * as jwt from "jsonwebtoken";
import { AuthRequest } from '../types/AuthRequest';

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Требуется авторизация' });
    }

    const JWT_SECRET = process.env.JWT_SECRET;

    if (!JWT_SECRET) {
        throw new HttpMessage('JWT_SECRET не существует', 500);
    }

    const token = authHeader.split(' ')[1];
    try {
        const payload = jwt.verify(token, JWT_SECRET);
        if (typeof payload === 'string') {
            throw new Error('Invalid token format');
        }
        if (!payload || !('id' in payload) || !('role' in payload)) {
            throw new Error('Invalid token payload');
        }
        req.user = {
            id: payload.id,
            role: payload.role
        };
        next();
    } catch (err) {
        next(new HttpMessage('Неверный или просроченный токен', 401));
    }
};