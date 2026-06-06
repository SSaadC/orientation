import { Router } from 'express';
import { register, login, getProfile, getAllUsers, deleteUser, updateUserRole } from '../controllers/auth.controller.js';
import { verifyToken } from '../middlewares/auth.middleware.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/profile', verifyToken, getProfile);
router.get('/users', verifyToken, getAllUsers);
router.delete('/users/:id', verifyToken, deleteUser);
router.put('/users/:id/role', verifyToken, updateUserRole);
export default router;
