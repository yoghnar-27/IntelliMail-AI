import React, { useState } from 'react';
import { ToneSelector } from '../ToneSelector/ToneSelector';
import { Tone } from '../../types';
import { useAIStore } from '../../store/aiStore';
import { useEmailStore } from '../../store/emailStore';
import { Sparkles, Send, RefreshCw, X, AlertTriangle, Wand2 } from 'lucide-react';

interface AIReplyComposerProps {
  emailContent: string;
  threadId: string;
  recipientEmail: string;
  subject: string;
  onClose: () => void;
}

export const AIReplyComposer: React.FC<AIReplyComposerProps> = ({
  emailContent,
  threadId,
  recipientEmail,
  subject,
  onClose,
}) => {
  const { generatedReply, selectedTone, customInstructions, isGeneratingReply, isRewriting, generateReplyDraft, rewriteDraft, setSelectedTone, setCustomInstructions, setGeneratedReply } = useAIStore();
  const { sendReply, isSending } = useEmailStore();

  const [draftText, setDraftText] = useState(generatedReply || '');
  const [instructions, setInstructions] = useState(customInstructions || '');
  const [sendStatus, setSendStatus] = useState<string | null>(null);

  const handleGenerate = async () => {
    await generateReplyDraft(emailContent, selectedTone, instructions, undefined, threadId);
    setDraftText(useAIStore.getState().generatedReply);
  };

  const handleRewrite = async () => {
    if (!draftText) return;
    await rewriteDraft(draftText, selectedTone);
    setDraftText(useAIStore.getState().generatedReply);
  };

  const handleSend = async () => {
    if (!draftText.trim()) return;
    setSendStatus('Sending...');
    const replySubject = subject.startsWith('Re:') ? subject : `Re: ${subject}`;
    const success = await sendReply({
      threadId,
      to: [recipientEmail],
      subject: replySubject,
      body: draftText,
    });

    if (success) {
      setSendStatus('Sent successfully!');
      setTimeout(() => {
        onClose();
      }, 1200);
    } else {
      setSendStatus('Failed to send reply');
    }
  };

  return (
    <div className="rounded-xl border border-purple-500/30 bg-slate-900/90 p-5 shadow-2xl backdrop-blur-lg space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-purple-500/20 text-purple-400">
            <Sparkles className="w-5 h-5 animate-spin-slow" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">AI Smart Reply Assistant</h3>
            <p className="text-xs text-slate-400">Compose, tune, review & send AI draft responses</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Tone & Custom Instructions */}
      <div className="space-y-3">
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">Select Desired Tone</label>
          <ToneSelector selectedTone={selectedTone} onSelectTone={setSelectedTone} disabled={isGeneratingReply} />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">
            Custom Instructions <span className="text-slate-500 font-normal">(Optional)</span>
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={instructions}
              onChange={(e) => {
                setInstructions(e.target.value);
                setCustomInstructions(e.target.value);
              }}
              placeholder="e.g. Confirm attendance for 10 AM, ask for budget details..."
              className="flex-1 bg-slate-800/80 border border-slate-700/80 rounded-lg px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
            />
            <button
              onClick={handleGenerate}
              disabled={isGeneratingReply}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-medium transition-all shadow-glow disabled:opacity-50"
            >
              {isGeneratingReply ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Wand2 className="w-3.5 h-3.5" />
                  {draftText ? 'Regenerate' : 'Generate Reply'}
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Editable Reply Body */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <label className="block text-xs font-medium text-slate-300">
            Editable Reply Draft <span className="text-amber-400 text-[11px] font-normal">(Review before sending)</span>
          </label>
          {draftText && (
            <button
              onClick={handleRewrite}
              disabled={isRewriting}
              className="text-xs text-purple-400 hover:text-purple-300 flex items-center gap-1"
            >
              <RefreshCw className={`w-3 h-3 ${isRewriting ? 'animate-spin' : ''}`} />
              Polishing tone
            </button>
          )}
        </div>
        <textarea
          rows={6}
          value={draftText}
          onChange={(e) => {
            setDraftText(e.target.value);
            setGeneratedReply(e.target.value);
          }}
          placeholder="Click 'Generate Reply' above to auto-draft, or start typing your response here..."
          className="w-full bg-slate-950/80 border border-slate-800 rounded-lg p-3 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-purple-500 leading-relaxed font-sans"
        />
      </div>

      {/* Explicit User Action Guard Notice & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-3">
        <div className="flex items-center gap-1.5 text-[11px] text-amber-400/90">
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>AI will NEVER send emails automatically. Review draft carefully.</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onClose}
            className="px-3 py-1.5 rounded-lg border border-slate-700 text-xs text-slate-300 hover:bg-slate-800 transition-colors"
          >
            Cancel
          </button>

          <button
            onClick={handleSend}
            disabled={!draftText.trim() || isSending}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md transition-all disabled:opacity-50"
          >
            {isSending ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                Send Final Reply
              </>
            )}
          </button>
        </div>
      </div>
      {sendStatus && <p className="text-xs text-center text-emerald-400 font-medium">{sendStatus}</p>}
    </div>
  );
};
