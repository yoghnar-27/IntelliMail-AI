import axios from 'axios';
import { Email, User, Activity, AISummary, AIReplyResult, Tone } from '../types';

const API_BASE = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to attach token from localStorage if present
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('intellimail_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export const authAPI = {
  getMe: async (): Promise<{ user: User }> => {
    const res = await api.get('/auth/me');
    return res.data.data;
  },
  demoLogin: async (): Promise<{ user: User; token: string }> => {
    const res = await api.post('/auth/demo');
    if (res.data.data?.token) {
      localStorage.setItem('intellimail_token', res.data.data.token);
    }
    return res.data.data;
  },
  logout: async (): Promise<void> => {
    await api.post('/auth/logout');
    localStorage.removeItem('intellimail_token');
  },
};

export const gmailAPI = {
  getStatus: async () => {
    const res = await api.get('/gmail/status');
    return res.data.data;
  },
  disconnect: async () => {
    const res = await api.post('/gmail/disconnect');
    return res.data.data;
  },
  getMessages: async (query: string = ''): Promise<Email[]> => {
    const res = await api.get('/gmail/messages', { params: { q: query } });
    return res.data.data;
  },
  getMessage: async (id: string): Promise<Email> => {
    const res = await api.get(`/gmail/messages/${id}`);
    return res.data.data;
  },
  getThread: async (threadId: string): Promise<Email[]> => {
    const res = await api.get(`/gmail/threads/${threadId}`);
    return res.data.data;
  },
  search: async (query: string): Promise<Email[]> => {
    const res = await api.get('/gmail/search', { params: { q: query } });
    return res.data.data;
  },
  markRead: async (id: string) => {
    const res = await api.post(`/gmail/messages/${id}/read`);
    return res.data.data;
  },
  markUnread: async (id: string) => {
    const res = await api.post(`/gmail/messages/${id}/unread`);
    return res.data.data;
  },
  star: async (id: string) => {
    const res = await api.post(`/gmail/messages/${id}/star`);
    return res.data.data;
  },
  unstar: async (id: string) => {
    const res = await api.post(`/gmail/messages/${id}/unstar`);
    return res.data.data;
  },
  archive: async (id: string) => {
    const res = await api.post(`/gmail/messages/${id}/archive`);
    return res.data.data;
  },
  delete: async (id: string) => {
    const res = await api.delete(`/gmail/messages/${id}`);
    return res.data.data;
  },
  send: async (data: { to: string[]; subject: string; body: string; cc?: string[]; bcc?: string[] }) => {
    const res = await api.post('/gmail/send', data);
    return res.data.data;
  },
  reply: async (data: { threadId: string; to: string[]; subject: string; body: string }) => {
    const res = await api.post('/gmail/reply', data);
    return res.data.data;
  },
};

export const aiAPI = {
  summarize: async (emailContent: string, emailId?: string, threadId?: string): Promise<AISummary> => {
    const res = await api.post('/ai/summarize', { emailContent, emailId, threadId });
    return res.data.data;
  },
  generateReply: async (
    emailContent: string,
    tone: Tone = 'Professional',
    instructions: string = '',
    emailId?: string,
    threadId?: string
  ): Promise<AIReplyResult> => {
    const res = await api.post('/ai/reply', { emailContent, tone, instructions, emailId, threadId });
    return res.data.data;
  },
  rewrite: async (draft: string, tone: Tone = 'Professional'): Promise<{ draft: string }> => {
    const res = await api.post('/ai/rewrite', { draft, tone });
    return res.data.data;
  },
  explain: async (emailContent: string): Promise<{ explanation: string }> => {
    const res = await api.post('/ai/explain', { emailContent });
    return res.data.data;
  },
  actionItems: async (emailContent: string): Promise<{ actionItems: string[] }> => {
    const res = await api.post('/ai/action-items', { emailContent });
    return res.data.data;
  },
};

export const activityAPI = {
  getActivity: async (): Promise<Activity[]> => {
    const res = await api.get('/activity');
    return res.data.data;
  },
};
