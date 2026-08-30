export type Tone = 'Professional' | 'Friendly' | 'Formal' | 'Concise';

export interface EmailSender {
  name: string;
  email: string;
}

export interface EmailRecipients {
  to: string[];
  cc?: string[];
  bcc?: string[];
}

export interface EmailAttachment {
  filename: string;
  mimeType: string;
  size: number;
  attachmentId?: string;
}

export interface Email {
  messageId: string;
  threadId: string;
  sender: EmailSender;
  recipients: EmailRecipients;
  subject: string;
  preview: string;
  body: string;
  timestamp: string;
  labels: string[];
  isRead: boolean;
  isStarred: boolean;
  attachments?: EmailAttachment[];
}

export interface User {
  id: string;
  googleId?: string;
  name: string;
  email: string;
  profileImage?: string;
  createdAt?: string;
  lastLogin?: string;
}

export interface Activity {
  _id?: string;
  userId: string;
  action: string;
  resourceId?: string;
  status: 'success' | 'failure';
  metadata?: any;
  timestamp: string;
}

export interface AISummary {
  shortSummary: string;
  mainPoints: string[];
  importantRequests: string[];
  actionItems: string[];
  deadlines: string[];
}

export interface AIReplyResult {
  reply: string;
  tone: Tone;
}
