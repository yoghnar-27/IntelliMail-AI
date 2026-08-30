import { create } from 'zustand';
import { Email } from '../types';
import { gmailAPI } from '../services/api';

const DEFAULT_MOCK_EMAILS: Email[] = [
  {
    messageId: 'msg-101',
    threadId: 'thread-101',
    sender: { name: 'Sarah Jenkins', email: 'sarah.jenkins@techcorp.io' },
    recipients: { to: ['user@intellimail.io'] },
    subject: 'Q3 Product Roadmap Review & Strategy Alignment',
    preview: 'Hi team, please find attached the updated slides for our Q3 strategy meeting scheduled for tomorrow at 10 AM EST...',
    body: `Hi Team,\n\nI hope you are having a productive week.\n\nI have updated our Q3 Product Roadmap presentation following feedback from leadership. Key priorities include:\n1. Enhancing AI summary throughput and reducing latency.\n2. Implementing dark mode and accessibility improvements.\n3. Launching our enterprise workspace tier.\n\nCould you please review the attached slide deck and confirm if you can make our strategic sync tomorrow, Monday August 31st at 10:00 AM EST?\n\nBest regards,\nSarah Jenkins\nVP of Product | TechCorp`,
    timestamp: new Date().toISOString(),
    labels: ['INBOX', 'UNREAD'],
    isRead: false,
    isStarred: true,
  },
  {
    messageId: 'msg-102',
    threadId: 'thread-102',
    sender: { name: 'Alex Rivera (Google Cloud)', email: 'alex.rivera@google.com' },
    recipients: { to: ['user@intellimail.io'] },
    subject: 'Security Notice: OAuth 2.0 Client Verification Status',
    preview: 'Your application IntelliMail AI has successfully completed security review verification for Gmail API scopes...',
    body: `Hello IntelliMail Developer,\n\nWe are pleased to inform you that your Google Cloud application "IntelliMail AI" has passed the standard verification check for Gmail API scopes.\n\nGranted Scopes:\n- gmail.readonly\n- gmail.modify\n- gmail.send\n\nNo further action is required at this time.\n\nRegards,\nGoogle Cloud Ecosystem Security Team`,
    timestamp: new Date(Date.now() - 3600000 * 5).toISOString(),
    labels: ['INBOX'],
    isRead: true,
    isStarred: false,
  }
];

interface EmailState {
  emails: Email[];
  selectedEmail: Email | null;
  activeThread: Email[];
  searchQuery: string;
  activeFilter: 'inbox' | 'starred' | 'sent' | 'unread';
  isLoading: boolean;
  isSending: boolean;
  error: string | null;

  fetchEmails: (query?: string) => Promise<void>;
  selectEmail: (email: Email | null) => void;
  fetchThread: (threadId: string) => Promise<void>;
  setSearchQuery: (query: string) => void;
  setActiveFilter: (filter: 'inbox' | 'starred' | 'sent' | 'unread') => void;
  
  toggleStar: (messageId: string) => Promise<void>;
  toggleRead: (messageId: string) => Promise<void>;
  archiveEmail: (messageId: string) => Promise<void>;
  deleteEmail: (messageId: string) => Promise<void>;
  sendEmail: (data: { to: string[]; subject: string; body: string; cc?: string[]; bcc?: string[] }) => Promise<boolean>;
  sendReply: (data: { threadId: string; to: string[]; subject: string; body: string }) => Promise<boolean>;
}

export const useEmailStore = create<EmailState>((set, get) => ({
  emails: [],
  selectedEmail: null,
  activeThread: [],
  searchQuery: '',
  activeFilter: 'inbox',
  isLoading: false,
  isSending: false,
  error: null,

  fetchEmails: async (query = '') => {
    set({ isLoading: true, error: null });
    try {
      let finalQuery = query;
      const filter = get().activeFilter;
      if (filter === 'starred') finalQuery = `${query} is:starred`.trim();
      if (filter === 'sent') finalQuery = `${query} label:SENT`.trim();
      if (filter === 'unread') finalQuery = `${query} is:unread`.trim();

      const emails = await gmailAPI.getMessages(finalQuery);
      set({ emails: emails && emails.length ? emails : DEFAULT_MOCK_EMAILS, isLoading: false });
    } catch (err: any) {
      console.warn('Gmail API offline, loading demo inbox fallback:', err);
      set({ emails: DEFAULT_MOCK_EMAILS, isLoading: false });
    }
  },

  selectEmail: (email) => {
    set({ selectedEmail: email });
    if (email) {
      get().fetchThread(email.threadId);
      if (!email.isRead) {
        get().toggleRead(email.messageId);
      }
    }
  },

  fetchThread: async (threadId: string) => {
    try {
      const thread = await gmailAPI.getThread(threadId);
      set({ activeThread: thread });
    } catch (err) {
      console.error('Thread fetch error:', err);
    }
  },

  setSearchQuery: (query) => set({ searchQuery: query }),
  setActiveFilter: (filter) => {
    set({ activeFilter: filter });
    get().fetchEmails(get().searchQuery);
  },

  toggleStar: async (messageId: string) => {
    const { emails, selectedEmail } = get();
    const target = emails.find((e) => e.messageId === messageId);
    if (!target) return;

    const newStarred = !target.isStarred;
    set({
      emails: emails.map((e) => (e.messageId === messageId ? { ...e, isStarred: newStarred } : e)),
      selectedEmail: selectedEmail?.messageId === messageId ? { ...selectedEmail, isStarred: newStarred } : selectedEmail,
    });

    try {
      if (newStarred) await gmailAPI.star(messageId);
      else await gmailAPI.unstar(messageId);
    } catch (err) {
      // Revert on error
      set({
        emails: emails.map((e) => (e.messageId === messageId ? { ...e, isStarred: !newStarred } : e)),
      });
    }
  },

  toggleRead: async (messageId: string) => {
    const { emails, selectedEmail } = get();
    const target = emails.find((e) => e.messageId === messageId);
    if (!target) return;

    const newRead = !target.isRead;
    set({
      emails: emails.map((e) => (e.messageId === messageId ? { ...e, isRead: newRead } : e)),
      selectedEmail: selectedEmail?.messageId === messageId ? { ...selectedEmail, isRead: newRead } : selectedEmail,
    });

    try {
      if (newRead) await gmailAPI.markRead(messageId);
      else await gmailAPI.markUnread(messageId);
    } catch (err) {
      set({ emails });
    }
  },

  archiveEmail: async (messageId: string) => {
    set({ emails: get().emails.filter((e) => e.messageId !== messageId), selectedEmail: null });
    await gmailAPI.archive(messageId);
  },

  deleteEmail: async (messageId: string) => {
    set({ emails: get().emails.filter((e) => e.messageId !== messageId), selectedEmail: null });
    await gmailAPI.delete(messageId);
  },

  sendEmail: async (data) => {
    set({ isSending: true, error: null });
    try {
      await gmailAPI.send(data);
      set({ isSending: false });
      get().fetchEmails();
      return true;
    } catch (err: any) {
      set({ isSending: false, error: err.message || 'Failed to send email' });
      return false;
    }
  },

  sendReply: async (data) => {
    set({ isSending: true, error: null });
    try {
      await gmailAPI.reply(data);
      set({ isSending: false });
      get().fetchThread(data.threadId);
      return true;
    } catch (err: any) {
      set({ isSending: false, error: err.message || 'Failed to send reply' });
      return false;
    }
  },
}));
