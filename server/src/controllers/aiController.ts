import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { AIService } from '../services/aiService';
import { sendSuccess, sendError } from '../utils/response';

export class AIController {
  static async summarize(req: AuthenticatedRequest, res: Response) {
    try {
      const { emailContent, emailId, threadId } = req.body;
      if (!emailContent) {
        return sendError(res, 'Email content is required for summarization', 400);
      }
      const summary = await AIService.summarize(req.user!.id, emailContent, emailId, threadId);
      return sendSuccess(res, summary, 'Email summarized successfully');
    } catch (error: any) {
      return sendError(res, error.message, 500);
    }
  }

  static async generateReply(req: AuthenticatedRequest, res: Response) {
    try {
      const { emailContent, tone, instructions, emailId, threadId } = req.body;
      if (!emailContent) {
        return sendError(res, 'Email content is required for reply generation', 400);
      }
      const reply = await AIService.generateReply(
        req.user!.id,
        emailContent,
        tone || 'Professional',
        instructions || '',
        emailId,
        threadId
      );
      return sendSuccess(res, reply, 'AI reply draft generated');
    } catch (error: any) {
      return sendError(res, error.message, 500);
    }
  }

  static async rewriteDraft(req: AuthenticatedRequest, res: Response) {
    try {
      const { draft, tone } = req.body;
      if (!draft) {
        return sendError(res, 'Draft content is required', 400);
      }
      const result = await AIService.rewriteDraft(req.user!.id, draft, tone);
      return sendSuccess(res, result, 'Draft rewritten successfully');
    } catch (error: any) {
      return sendError(res, error.message, 500);
    }
  }

  static async explainEmail(req: AuthenticatedRequest, res: Response) {
    try {
      const { emailContent } = req.body;
      if (!emailContent) {
        return sendError(res, 'Email content is required', 400);
      }
      const explanation = await AIService.explainEmail(req.user!.id, emailContent);
      return sendSuccess(res, explanation);
    } catch (error: any) {
      return sendError(res, error.message, 500);
    }
  }

  static async extractActionItems(req: AuthenticatedRequest, res: Response) {
    try {
      const { emailContent } = req.body;
      if (!emailContent) {
        return sendError(res, 'Email content is required', 400);
      }
      const items = await AIService.extractActionItems(req.user!.id, emailContent);
      return sendSuccess(res, items);
    } catch (error: any) {
      return sendError(res, error.message, 500);
    }
  }
}
