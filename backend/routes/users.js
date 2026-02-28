import express from 'express';
import { 
  getUsers, 
  getUserById, 
  updateProfile, 
  updatePassword,
  deleteUser 
} from '../controllers/userController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

router.use(protect); // All routes require authentication

router.get('/', getUsers);
router.get('/:id', getUserById);
router.put('/profile', updateProfile);
router.put('/password', updatePassword);
router.delete('/:id', admin, deleteUser);

export default router;
