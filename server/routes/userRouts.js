import express from 'express';
import { register, login, getAllUsers, updateUserRole, deleteUser, createUser } from '../controllers/userControllers.js';
import { protect, adminOnly } from '../config/authMiddleware.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);


router.post('/create', protect, adminOnly, createUser);
router.get('/all', protect, adminOnly, getAllUsers);
router.put('/role/:id', protect, adminOnly, updateUserRole);
router.delete('/:id', protect, adminOnly, deleteUser);

export default router;