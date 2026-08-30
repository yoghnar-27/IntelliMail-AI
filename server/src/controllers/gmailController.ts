import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { GmailService } from '../services/gmailService';
import { EmailService } from '../services/emailService';
import { sendSuccess, sendError } from '../utils/response';

export class GmailController {
  static async getStatus(req: AuthenticatedRequest, res: Response) {
    try {
      const status = await GmailService.getStatus(req.user!.id);
      return sendSuccess(res, status);
    } catch (error: any) {
      return sendError(res, error.message, 500);
    }
  }

  static async disconnect(req: AuthenticatedRequest, res: Response) {
    try {
      const result = await GmailService.disconnect(req.user!.id);
      return sendSuccess(res, result);
    } catch (error: any) {
      return sendError(res, error.message, 500);
    }
  }

  static async getMessages(req: AuthenticatedRequest, res: Response) {
    try {
      const query = (req.query.q as string) || '';
      const maxResults = parseInt(req.query.maxResults as string) || 20;
      const messages = await EmailService.getMessages(req.user!.id, query, maxResults);
      return sendSuccess(res, messages);
    } catch (error: any) {
      return sendError(res, error.message, 500);
    }
  }

  static async getMessageById(req: AuthenticatedRequest, res: Response) {
    try {
      const { id } = req.params;
      const email = await EmailService.getMessageById(req.user!.id, id);
      if (!email) {
        return sendError(res, 'Email not found', 404);
      }
      return sendSuccess(res, email);
    } catch (error: any) {
      return sendError(res, error.message, 500);
    }
  }

  static async getThreadById(req: AuthenticatedRequest, res: Response) {
    try {
      const { id } = req.params;
      const thread = await EmailService.getThreadById(req.user!.id, id);
      return sendSuccess(res, thread);
    } catch (error: any) {
      return sendError(res, error.message, 500);
    }
  }

  static async searchMessages(req: AuthenticatedRequest, res: Response) {
    try {
      const query = (req.query.q as string) || '';
      const messages = await EmailService.getMessages(req.user!.id, query);
      return sendSuccess(res, messages);
    } catch (error: any) {
      return sendError(res, error.message, 500);
    }
  }

  static async markRead(req: AuthenticatedRequest, res: Response) {
    try {
      const { id } = req.params;
      await EmailService.markAsRead(req.user!.id, id);
      return sendSuccess(res, { id, isRead: true }, 'Marked as read');
    } catch (error: any) {
      return sendError(res, error.message, 500);
    }
  }

  static async markUnread(req: AuthenticatedRequest, res: Response) {
    try {
      const { id } = req.params;
      await EmailService.markAsUnread(req.user!.id, id);
      return sendSuccess(res, { id, isRead: false }, 'Marked as unread');
    } catch (error: any) {
      return sendError(res, error.message, 500);
    }
  }

  static async star(req: AuthenticatedRequest, res: Response) {
    try {
      const { id } = req.params;
      await EmailService.starEmail(req.user!.id, id);
      return sendSuccess(res, { id, isStarred: true }, 'Email starred');
    } catch (error: any) {
      return sendError(res, error.message, 500);
    }
  }

  static async unstar(req: AuthenticatedRequest, res: Response) {
    try {
      const { id } = req.params;
      await EmailService.unstarEmail(req.user!.id, id);
      return sendSuccess(res, { id, isStarred: false }, 'Email unstarred');
    } catch (error: any) {
      return sendError(res, error.message, 500);
    }
  }

  static async archive(req: AuthenticatedRequest, res: Response) {
    try {
      const { id } = req.params;
      await EmailService.archiveEmail(req.user!.id, id);
      return sendSuccess(res, { id, archived: true }, 'Email archived');
    } catch (error: any) {
      return sendError(res, error.message, 500);
    }
  }

  static async deleteMessage(req: AuthenticatedRequest, res: Response) {
    try {
      const { id } = req.params;
      await EmailService.deleteEmail(req.user!.id, id);
      return sendSuccess(res, { id, deleted: true }, 'Email deleted');
    } catch (error: any) {
      return sendError(res, error.message, 500);
    }
  }

  static async sendEmail(req: AuthenticatedRequest, res: Response) {
    try {
      const { to, subject, body, cc, bcc } = req.body;
      const result = await EmailService.sendEmail(req.user!.id, to, subject, body, cc, bcc);
      return sendSuccess(res, result, 'Email sent successfully');
    } catch (error: any) {
      return sendError(res, error.message, 500);
    }
  }

  static async replyEmail(req: AuthenticatedRequest, res: Response) {
    try {
      const { threadId, to, subject, body } = req.body;
      const result = await EmailService.sendEmail(req.user!.id, to, subject, body, undefined, undefined, threadId);
      return sendSuccess(res, result, 'Reply sent successfully');
    } catch (error: any) {
      return sendError(res, error.message, 500);
    }
  }
}
