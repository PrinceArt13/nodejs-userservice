import { Request, Response } from 'express';
import { UserService } from '../services/UserService';
import { AuthRequest } from '../types/AuthRequest';
import { HttpMessage } from '../messages/HttpMessage';

const userService = new UserService();

export const registerUser = async (req: Request, res: Response) => {
    const { firstname, lastname, patronymic, birthDate, email, password, role } = req.body;
    const result = await userService.register(firstname, lastname, patronymic, new Date(birthDate), email, password, role);
    res.status(result.statusCode).json({ message: result.message });
};

export const loginUser = async (req: Request, res: Response) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ error: 'Email и пароль обязательны' });
    }
    const result = await userService.login(email, password);
    res.status(result.statusCode).json({ message: result.message });
};

export const getUserById = async (req: AuthRequest, res: Response) => {
    const { id } = req.params;
    const { id: requesterId, role: requesterRole } = req.user!;
    const result = await userService.getUserById(parseInt(id), parseInt(requesterId), requesterRole);
    if (result instanceof HttpMessage) {
        res.status(result.statusCode).json({ message: result.message });
    }
    else res.status(200).json(result);
};

export const getAllUsers = async (req: AuthRequest, res: Response) => {
    const { role: requesterRole } = req.user!;
    const result = await userService.getAllUsers(requesterRole);
    if (result instanceof HttpMessage) {
        res.status(result.statusCode).json({ message: result.message });
    }
    else res.status(200).json(result);
};

export const blockUser = async (req: AuthRequest, res: Response) => {
    const { id } = req.params;
    const { id: requesterId, role: requesterRole } = req.user!;

    const result = await userService.blockUser(parseInt(id), parseInt(requesterId), requesterRole);
    res.status(result.statusCode).json({ message: result.message });
}