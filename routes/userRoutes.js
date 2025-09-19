import express from 'express';
const router = express.Router();
import { 
    authUser, 
    registerUser, 
    getUsers, 
    deleteUser, 
    requestBecomeSeller,
    updateSellerStatus
} from '../controllers/userController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

router.route('/').post(registerUser).get(protect, admin, getUsers);
router.post('/login', authUser);
router.route('/profile/request-seller').put(protect, requestBecomeSeller);

router.route('/:id').delete(protect, admin, deleteUser);
router.route('/:id/seller-status').put(protect, admin, updateSellerStatus);


export default router;

