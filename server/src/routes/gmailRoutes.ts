import { Router } from 'express';
import { GmailController } from '../controllers/gmailController';
import { authenticateToken } from '../middleware/auth';
import { validateBody, emailComposerSchema, replyComposerSchema } from '../middleware/validation';

const router = Router();

router.use(authenticateToken);

router.get('/status', GmailController.getStatus);
router.post('/disconnect', GmailController.disconnect);

router.get('/messages', GmailController.getMessages);
router.get('/messages/:id', GmailController.getMessageById);
router.get('/threads/:id', GmailController.getThreadById);
router.get('/search', GmailController.searchMessages);

router.post('/messages/:id/read', GmailController.markRead);
router.post('/messages/:id/unread', GmailController.markUnread);
router.post('/messages/:id/star', GmailController.star);
router.post('/messages/:id/unstar', GmailController.unstar);
router.post('/messages/:id/archive', GmailController.archive);
router.delete('/messages/:id', GmailController.deleteMessage);

router.post('/send', validateBody(emailComposerSchema), GmailController.sendEmail);
router.post('/reply', validateBody(replyComposerSchema), GmailController.replyEmail);

export default router;
