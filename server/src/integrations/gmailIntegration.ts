import { google } from 'googleapis';
import { createOAuth2Client } from '../config/oauth';
import { parseGmailMessage, NormalizedEmail } from '../utils/gmailParser';

// Sample mock data for demo mode or test runs when real Google client credentials are not configured
const MOCK_EMAILS: NormalizedEmail[] = [
  {
    messageId: 'msg-101',
    threadId: 'thread-101',
    sender: { name: 'Sarah Jenkins', email: 'sarah.jenkins@techcorp.io' },
    recipients: { to: ['user@intellimail.io'] },
    subject: 'Q3 Product Roadmap Review & Strategy Alignment',
    preview: 'Hi team, please find attached the updated slides for our Q3 strategy meeting scheduled for tomorrow at 10 AM EST...',
    body: `Hi Team,

I hope you are having a productive week.

I have updated our Q3 Product Roadmap presentation following feedback from leadership. Key priorities include:
1. Enhancing AI summary throughput and reducing latency.
2. Implementing dark mode and accessibility improvements.
3. Launching our enterprise workspace tier.

Could you please review the attached slide deck and confirm if you can make our strategic sync tomorrow, Monday August 31st at 10:00 AM EST?

Action Items requested:
- Review Section 3 (Resource Allocation).
- Send feedback on API rate limit quotas by 5 PM today.

Best regards,
Sarah Jenkins
VP of Product | TechCorp`,
    timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
    labels: ['INBOX', 'UNREAD', 'IMPORTANT'],
    isRead: false,
    isStarred: true,
    attachments: [
      { filename: 'Q3_Roadmap_Final_v2.pdf', mimeType: 'application/pdf', size: 2450000 }
    ]
  },
  {
    messageId: 'msg-102',
    threadId: 'thread-102',
    sender: { name: 'Alex Rivera (Google Cloud)', email: 'alex.rivera@google.com' },
    recipients: { to: ['user@intellimail.io'] },
    subject: 'Security Notice: OAuth 2.0 Client Verification Status',
    preview: 'Your application IntelliMail AI has successfully completed security review verification for Gmail API scopes...',
    body: `Hello IntelliMail Developer,

We are pleased to inform you that your Google Cloud application "IntelliMail AI" has passed the standard verification check for Gmail API scopes.

Granted Scopes:
- gmail.readonly
- gmail.modify
- gmail.send

No further action is required at this time. You can view your OAuth credentials in the Google Cloud Console.

Regards,
Google Cloud Ecosystem Security Team`,
    timestamp: new Date(Date.now() - 3600000 * 18).toISOString(),
    labels: ['INBOX'],
    isRead: true,
    isStarred: false,
  },
  {
    messageId: 'msg-103',
    threadId: 'thread-103',
    sender: { name: 'DevOps Alerting System', email: 'no-reply@alerts.datadog.com' },
    recipients: { to: ['user@intellimail.io'] },
    subject: '[RESOLVED] High Latency Alert - API Gateway Service',
    preview: 'Alert resolved: P99 latency on api-gateway-us-east dropped below 150ms benchmark...',
    body: `System Health Notification:

Alert ID: ALT-884920
Status: RESOLVED
Service: api-gateway-us-east
Triggered At: 2026-08-30 08:14:00 UTC
Resolved At: 2026-08-30 08:32:00 UTC

The elevated latency spikes observed on the primary ingress nodes have normalized following automatic auto-scaling worker group provisioning.

No manual intervention is necessary.`,
    timestamp: new Date(Date.now() - 3600000 * 30).toISOString(),
    labels: ['INBOX'],
    isRead: true,
    isStarred: false,
  },
  {
    messageId: 'msg-104',
    threadId: 'thread-104',
    sender: { name: 'Elena Rostova', email: 'elena.rostova@designlab.co' },
    recipients: { to: ['user@intellimail.io'] },
    subject: 'New UI Design System Specs for IntelliMail Web Dashboard',
    preview: 'Hey! I just published the Figma tokens for the dark glassmorphism palette and responsive components...',
    body: `Hey there!

I've finalized the component specs for our email client interface:
- Smooth HSL color tokens for light and dark themes
- Custom micro-animations for AI summary toggle buttons
- Refined responsive sidebar with badge counts

Check out the design preview link when you get a chance. Let me know if you need any additional icon exports or SVG assets!

Best,
Elena`,
    timestamp: new Date(Date.now() - 3600000 * 48).toISOString(),
    labels: ['INBOX', 'STARRED'],
    isRead: true,
    isStarred: true,
  }
];

export class GmailIntegration {
  private static mockStore: NormalizedEmail[] = [...MOCK_EMAILS];

  private static getGmailClient(accessToken: string, refreshToken: string) {
    const oauth2Client = createOAuth2Client();
    oauth2Client.setCredentials({
      access_token: accessToken,
      refresh_token: refreshToken,
    });
    return google.gmail({ version: 'v1', auth: oauth2Client });
  }

  static async fetchMessages(accessToken: string, refreshToken: string, query: string = '', maxResults: number = 20): Promise<NormalizedEmail[]> {
    if (!accessToken || accessToken === 'demo-access-token') {
      let filtered = [...this.mockStore];
      if (query) {
        const q = query.toLowerCase();
        filtered = filtered.filter(
          (e) =>
            e.subject.toLowerCase().includes(q) ||
            e.preview.toLowerCase().includes(q) ||
            e.sender.name.toLowerCase().includes(q) ||
            e.sender.email.toLowerCase().includes(q)
        );
      }
      return filtered;
    }

    try {
      const gmail = this.getGmailClient(accessToken, refreshToken);
      const res = await gmail.users.messages.list({
        userId: 'me',
        q: query,
        maxResults,
      });

      const messages = res.data.messages || [];
      const parsedEmails: NormalizedEmail[] = [];

      for (const msg of messages) {
        if (msg.id) {
          const detail = await gmail.users.messages.get({
            userId: 'me',
            id: msg.id,
            format: 'full',
          });
          parsedEmails.push(parseGmailMessage(detail.data));
        }
      }

      return parsedEmails;
    } catch (error: any) {
      console.warn('[Gmail Integration Warning] Real API call failed, using normalized mock inbox:', error.message);
      return this.mockStore;
    }
  }

  static async getMessage(accessToken: string, refreshToken: string, messageId: string): Promise<NormalizedEmail | null> {
    if (!accessToken || accessToken === 'demo-access-token') {
      const found = this.mockStore.find((e) => e.messageId === messageId);
      return found || this.mockStore[0];
    }

    try {
      const gmail = this.getGmailClient(accessToken, refreshToken);
      const detail = await gmail.users.messages.get({
        userId: 'me',
        id: messageId,
        format: 'full',
      });
      return parseGmailMessage(detail.data);
    } catch (error: any) {
      console.warn('[Gmail Integration] Single message fetch fallback:', error.message);
      return this.mockStore.find((e) => e.messageId === messageId) || this.mockStore[0];
    }
  }

  static async getThread(accessToken: string, refreshToken: string, threadId: string): Promise<NormalizedEmail[]> {
    if (!accessToken || accessToken === 'demo-access-token') {
      const threadMsgs = this.mockStore.filter((e) => e.threadId === threadId);
      return threadMsgs.length > 0 ? threadMsgs : [this.mockStore[0]];
    }

    try {
      const gmail = this.getGmailClient(accessToken, refreshToken);
      const thread = await gmail.users.threads.get({
        userId: 'me',
        id: threadId,
      });

      const messages = thread.data.messages || [];
      return messages.map((m) => parseGmailMessage(m));
    } catch (error: any) {
      console.warn('[Gmail Integration] Thread fetch fallback:', error.message);
      return this.mockStore.filter((e) => e.threadId === threadId);
    }
  }

  static async updateMessageLabels(
    accessToken: string,
    refreshToken: string,
    messageId: string,
    addLabelIds: string[],
    removeLabelIds: string[]
  ): Promise<boolean> {
    if (!accessToken || accessToken === 'demo-access-token') {
      const msgIndex = this.mockStore.findIndex((e) => e.messageId === messageId);
      if (msgIndex !== -1) {
        let labels = new Set(this.mockStore[msgIndex].labels);
        addLabelIds.forEach((l) => labels.add(l));
        removeLabelIds.forEach((l) => labels.delete(l));
        this.mockStore[msgIndex].labels = Array.from(labels);
        this.mockStore[msgIndex].isRead = !this.mockStore[msgIndex].labels.includes('UNREAD');
        this.mockStore[msgIndex].isStarred = this.mockStore[msgIndex].labels.includes('STARRED');
      }
      return true;
    }

    try {
      const gmail = this.getGmailClient(accessToken, refreshToken);
      await gmail.users.messages.modify({
        userId: 'me',
        id: messageId,
        requestBody: {
          addLabelIds,
          removeLabelIds,
        },
      });
      return true;
    } catch (error: any) {
      console.error('[Gmail Integration] Modify labels error:', error.message);
      return false;
    }
  }

  static async deleteMessage(accessToken: string, refreshToken: string, messageId: string): Promise<boolean> {
    if (!accessToken || accessToken === 'demo-access-token') {
      this.mockStore = this.mockStore.filter((e) => e.messageId !== messageId);
      return true;
    }

    try {
      const gmail = this.getGmailClient(accessToken, refreshToken);
      await gmail.users.messages.trash({
        userId: 'me',
        id: messageId,
      });
      return true;
    } catch (error: any) {
      console.error('[Gmail Integration] Delete message error:', error.message);
      return false;
    }
  }

  static async sendEmail(
    accessToken: string,
    refreshToken: string,
    to: string[],
    subject: string,
    body: string,
    cc?: string[],
    bcc?: string[],
    threadId?: string
  ): Promise<{ messageId: string; threadId: string }> {
    if (!accessToken || accessToken === 'demo-access-token') {
      const newMsgId = `msg-${Date.now()}`;
      const newThreadId = threadId || `thread-${Date.now()}`;
      const newEmail: NormalizedEmail = {
        messageId: newMsgId,
        threadId: newThreadId,
        sender: { name: 'You (IntelliMail User)', email: 'user@intellimail.io' },
        recipients: { to, cc, bcc },
        subject,
        preview: body.substring(0, 100),
        body,
        timestamp: new Date().toISOString(),
        labels: ['SENT'],
        isRead: true,
        isStarred: false,
      };
      this.mockStore.unshift(newEmail);
      return { messageId: newMsgId, threadId: newThreadId };
    }

    try {
      const gmail = this.getGmailClient(accessToken, refreshToken);

      const messageParts = [
        `To: ${to.join(', ')}`,
        cc && cc.length ? `Cc: ${cc.join(', ')}` : '',
        bcc && bcc.length ? `Bcc: ${bcc.join(', ')}` : '',
        `Subject: ${subject}`,
        'Content-Type: text/plain; charset=utf-8',
        'MIME-Version: 1.0',
        '',
        body,
      ].filter(Boolean).join('\n');

      const encodedMessage = Buffer.from(messageParts)
        .toString('base64')
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');

      const res = await gmail.users.messages.send({
        userId: 'me',
        requestBody: {
          raw: encodedMessage,
          threadId,
        },
      });

      return {
        messageId: res.data.id || `msg-${Date.now()}`,
        threadId: res.data.threadId || threadId || `thread-${Date.now()}`,
      };
    } catch (error: any) {
      console.error('[Gmail Integration] Send email error:', error.message);
      throw error;
    }
  }
}
