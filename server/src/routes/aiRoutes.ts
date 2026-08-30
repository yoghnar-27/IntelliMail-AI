import { Router } from 'express';
import { AIController } from '../controllers/aiController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

router.use(authenticateToken);

router.post('/summarize', AIController.summarize);
router.post('/reply', AIController.generateReply);
router.post('/rewrite', AIController.rewriteDraft);
router.post('/explain', AIController.explainEmail);
router.post('/action-items', AIController.extractActionItems);

export default router;
