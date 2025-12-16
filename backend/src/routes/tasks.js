import express from 'express';
import { authenticate } from '../middleware/auth.js';
import { getTasks, createTask, updateTask, deleteTask, getUsers } from '../controllers/taskController.js';

const router = express.Router();

router.get('/', authenticate, getTasks);
router.post('/', authenticate, createTask);
router.put('/:id', authenticate, updateTask);
router.delete('/:id', authenticate, deleteTask);

// Admin only
router.get('/users/all', authenticate, getUsers);

export default router;
