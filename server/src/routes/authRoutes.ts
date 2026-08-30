import { Router } from 'express';
import { AuthController } from '../controllers/authController';
import { authenticateToken } from '../middleware/auth';
import { authLimiter } from '../middleware/rateLimiter';

const router = Router();

router.get('/google', AuthController.startGoogleAuth);
router.get('/google/callback', AuthController.handleGoogleCallback);
router.post('/demo', authLimiter, AuthController.demoLogin);
router.get('/me', authenticateToken, AuthController.getMe);
router.post('/logout', authenticateToken, AuthController.logout);

export default router;
