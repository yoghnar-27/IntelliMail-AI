import { create } from 'zustand';
import { AISummary, Tone } from '../types';
import { aiAPI } from '../services/api';

interface AIState {
  summary: AISummary | null;
  generatedReply: string;
  selectedTone: Tone;
  customInstructions: string;
  isSummarizing: boolean;
  isGeneratingReply: boolean;
  isRewriting: boolean;
  error: string | null;

  summarizeEmail: (content: string, emailId?: string, threadId?: string) => Promise<void>;
  generateReplyDraft: (
    content: string,
    tone?: Tone,
    instructions?: string,
    emailId?: string,
    threadId?: string
  ) => Promise<void>;
  rewriteDraft: (draft: string, tone?: Tone) => Promise<void>;
  setSelectedTone: (tone: Tone) => void;
  setCustomInstructions: (inst: string) => void;
  setGeneratedReply: (reply: string) => void;
  clearAIState: () => void;
}

export const useAIStore = create<AIState>((set, get) => ({
  summary: null,
  generatedReply: '',
  selectedTone: 'Professional',
  customInstructions: '',
  isSummarizing: false,
  isGeneratingReply: false,
  isRewriting: false,
  error: null,

  summarizeEmail: async (content, emailId, threadId) => {
    set({ isSummarizing: true, error: null, summary: null });
    try {
      const summary = await aiAPI.summarize(content, emailId, threadId);
      set({ summary, isSummarizing: false });
    } catch (err: any) {
      set({ isSummarizing: false, error: err.message || 'Summarization failed' });
    }
  },

  generateReplyDraft: async (content, tone, instructions, emailId, threadId) => {
    const activeTone = tone || get().selectedTone;
    const activeInstructions = instructions !== undefined ? instructions : get().customInstructions;
    set({ isGeneratingReply: true, error: null });
    try {
      const result = await aiAPI.generateReply(content, activeTone, activeInstructions, emailId, threadId);
      set({ generatedReply: result.reply, selectedTone: activeTone, isGeneratingReply: false });
    } catch (err: any) {
      set({ isGeneratingReply: false, error: err.message || 'Reply generation failed' });
    }
  },

  rewriteDraft: async (draft, tone) => {
    const activeTone = tone || get().selectedTone;
    set({ isRewriting: true, error: null });
    try {
      const result = await aiAPI.rewrite(draft, activeTone);
      set({ generatedReply: result.draft, isRewriting: false });
    } catch (err: any) {
      set({ isRewriting: false, error: err.message || 'Draft rewrite failed' });
    }
  },

  setSelectedTone: (selectedTone) => set({ selectedTone }),
  setCustomInstructions: (customInstructions) => set({ customInstructions }),
  setGeneratedReply: (generatedReply) => set({ generatedReply }),
  clearAIState: () =>
    set({
      summary: null,
      generatedReply: '',
      customInstructions: '',
      error: null,
      isSummarizing: false,
      isGeneratingReply: false,
      isRewriting: false,
    }),
}));
