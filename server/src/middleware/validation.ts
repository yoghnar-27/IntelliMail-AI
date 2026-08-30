import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { sendError } from '../utils/response';

export const validateBody = (schema: z.ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        const message = error.errors.map((e) => `${e.path.join('.')}: ${e.message}`).join(', ');
        return sendError(res, `Validation Error: ${message}`, 400);
      }
      return sendError(res, 'Invalid request data', 400);
    }
  };
};

export const emailComposerSchema = z.object({
  to: z.array(z.string().email('Invalid email recipient')).min(1, 'At least one recipient is required'),
  cc: z.array(z.string().email('Invalid CC email')).optional(),
  bcc: z.array(z.string().email('Invalid BCC email')).optional(),
  subject: z.string().min(1, 'Subject is required'),
  body: z.string().min(1, 'Message body is required'),
});

export const replyComposerSchema = z.object({
  threadId: z.string().min(1, 'Thread ID is required'),
  to: z.array(z.string().email()).min(1),
  subject: z.string().min(1),
  body: z.string().min(1, 'Reply message cannot be empty'),
});

export const aiReplySchema = z.object({
  emailContent: z.string().min(1, 'Email content is required'),
  tone: z.enum(['Professional', 'Friendly', 'Formal', 'Concise']).default('Professional'),
  instructions: z.string().optional(),
});
