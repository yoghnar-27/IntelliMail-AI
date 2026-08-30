import { GeminiIntegration } from '../integrations/geminiIntegration';
import { ActivityService } from './activityService';
import { AIInteraction } from '../models/AIInteraction';
import { isMongoConnected } from '../config/db';

export class AIService {
  static async summarize(userId: string, emailContent: string, emailId?: string, threadId?: string) {
    const summary = await GeminiIntegration.summarizeEmail(emailContent);

    if (isMongoConnected) {
      await AIInteraction.create({
        userId,
        emailId,
        threadId,
        action: 'summarize',
        generatedResult: summary.shortSummary,
        timestamp: new Date(),
      });
    }

    await ActivityService.logActivity(userId, 'email_summarized', emailId || '', 'success', {
      summaryLength: summary.shortSummary.length,
    });

    return summary;
  }

  static async generateReply(
    userId: string,
    emailContent: string,
    tone: 'Professional' | 'Friendly' | 'Formal' | 'Concise' = 'Professional',
    instructions: string = '',
    emailId?: string,
    threadId?: string
  ) {
    const replyText = await GeminiIntegration.generateReply(emailContent, tone, instructions);

    if (isMongoConnected) {
      await AIInteraction.create({
        userId,
        emailId,
        threadId,
        action: 'reply',
        promptMetadata: { tone, instructions },
        generatedResult: replyText,
        tone,
        timestamp: new Date(),
      });
    }

    await ActivityService.logActivity(userId, 'reply_generated', emailId || '', 'success', { tone });

    return {
      reply: replyText,
      tone,
    };
  }

  static async rewriteDraft(userId: string, draft: string, tone: string = 'Professional') {
    const refined = await GeminiIntegration.rewriteEmail(draft, tone);
    await ActivityService.logActivity(userId, 'reply_regenerated', '', 'success', { tone });
    return { draft: refined };
  }

  static async explainEmail(userId: string, emailContent: string) {
    const explanation = await GeminiIntegration.explainEmail(emailContent);
    return { explanation };
  }

  static async extractActionItems(userId: string, emailContent: string) {
    const actionItems = await GeminiIntegration.extractActionItems(emailContent);
    return { actionItems };
  }
}
