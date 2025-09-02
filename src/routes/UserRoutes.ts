import { Router } from 'express';
import { authMiddleware } from '../middleware/AuthMiddleware';
import {
    registerUser,
    loginUser,
    getUserById,
    getAllUsers,
    blockUser
} from '../controllers/UserController';

const router = Router();

router.post('/register', registerUser);
router.post('/login', loginUser);

// Защищённые маршруты
router.get('/me/:id', authMiddleware, getUserById); // GET /users/me/:id
router.get('/', authMiddleware, getAllUsers);
router.patch('/block/:id', authMiddleware, blockUser);

export default router;