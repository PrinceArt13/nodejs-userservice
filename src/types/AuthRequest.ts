// src/types/index.ts

import { Request } from 'express';

export interface AuthRequest extends Request {
    user?: {
        id: string;
        role: 'admin' | 'user';
    };
}