import { GmailIntegration } from '../integrations/gmailIntegration';
import { GmailService } from './gmailService';
import { ActivityService } from './activityService';

export class EmailService {
  static async getMessages(userId: string, query: string = '', maxResults: number = 20) {
    const tokens = await GmailService.getGmailTokens(userId);
    const messages = await GmailIntegration.fetchMessages(
      tokens?.accessToken || 'demo-access-token',
      tokens?.refreshToken || 'demo-refresh-token',
      query,
      maxResults
    );

    if (query) {
      await ActivityService.logActivity(userId, 'search_performed', '', 'success', { query });
    }

    return messages;
  }

  static async getMessageById(userId: string, id: string) {
    const tokens = await GmailService.getGmailTokens(userId);
    const email = await GmailIntegration.getMessage(
      tokens?.accessToken || 'demo-access-token',
      tokens?.refreshToken || 'demo-refresh-token',
      id
    );

    if (email) {
      await ActivityService.logActivity(userId, 'email_opened', id, 'success', { subject: email.subject });
    }

    return email;
  }

  static async getThreadById(userId: string, threadId: string) {
    const tokens = await GmailService.getGmailTokens(userId);
    return await GmailIntegration.getThread(
      tokens?.accessToken || 'demo-access-token',
      tokens?.refreshToken || 'demo-refresh-token',
      threadId
    );
  }

  static async markAsRead(userId: string, messageId: string) {
    const tokens = await GmailService.getGmailTokens(userId);
    const result = await GmailIntegration.updateMessageLabels(
      tokens?.accessToken || 'demo-access-token',
      tokens?.refreshToken || 'demo-refresh-token',
      messageId,
      [],
      ['UNREAD']
    );
    if (result) {
      await ActivityService.logActivity(userId, 'mark_read', messageId, 'success');
    }
    return result;
  }

  static async markAsUnread(userId: string, messageId: string) {
    const tokens = await GmailService.getGmailTokens(userId);
    const result = await GmailIntegration.updateMessageLabels(
      tokens?.accessToken || 'demo-access-token',
      tokens?.refreshToken || 'demo-refresh-token',
      messageId,
      ['UNREAD'],
      []
    );
    if (result) {
      await ActivityService.logActivity(userId, 'mark_unread', messageId, 'success');
    }
    return result;
  }

  static async starEmail(userId: string, messageId: string) {
    const tokens = await GmailService.getGmailTokens(userId);
    const result = await GmailIntegration.updateMessageLabels(
      tokens?.accessToken || 'demo-access-token',
      tokens?.refreshToken || 'demo-refresh-token',
      messageId,
      ['STARRED'],
      []
    );
    if (result) {
      await ActivityService.logActivity(userId, 'star_email', messageId, 'success');
    }
    return result;
  }

  static async unstarEmail(userId: string, messageId: string) {
    const tokens = await GmailService.getGmailTokens(userId);
    const result = await GmailIntegration.updateMessageLabels(
      tokens?.accessToken || 'demo-access-token',
      tokens?.refreshToken || 'demo-refresh-token',
      messageId,
      [],
      ['STARRED']
    );
    if (result) {
      await ActivityService.logActivity(userId, 'unstar_email', messageId, 'success');
    }
    return result;
  }

  static async archiveEmail(userId: string, messageId: string) {
    const tokens = await GmailService.getGmailTokens(userId);
    const result = await GmailIntegration.updateMessageLabels(
      tokens?.accessToken || 'demo-access-token',
      tokens?.refreshToken || 'demo-refresh-token',
      messageId,
      [],
      ['INBOX']
    );
    if (result) {
      await ActivityService.logActivity(userId, 'archive_email', messageId, 'success');
    }
    return result;
  }

  static async deleteEmail(userId: string, messageId: string) {
    const tokens = await GmailService.getGmailTokens(userId);
    const result = await GmailIntegration.deleteMessage(
      tokens?.accessToken || 'demo-access-token',
      tokens?.refreshToken || 'demo-refresh-token',
      messageId
    );
    if (result) {
      await ActivityService.logActivity(userId, 'delete_email', messageId, 'success');
    }
    return result;
  }

  static async sendEmail(
    userId: string,
    to: string[],
    subject: string,
    body: string,
    cc?: string[],
    bcc?: string[],
    threadId?: string
  ) {
    const tokens = await GmailService.getGmailTokens(userId);
    const result = await GmailIntegration.sendEmail(
      tokens?.accessToken || 'demo-access-token',
      tokens?.refreshToken || 'demo-refresh-token',
      to,
      subject,
      body,
      cc,
      bcc,
      threadId
    );

    await ActivityService.logActivity(userId, 'email_sent', result.messageId, 'success', {
      recipients: to,
      subject,
    });

    return result;
  }
}
