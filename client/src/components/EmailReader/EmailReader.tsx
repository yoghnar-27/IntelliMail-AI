import React, { useState } from 'react';
import { Email } from '../../types';
import { EmailThread } from '../EmailThread/EmailThread';
import { AISummaryCard } from '../AISummaryCard/AISummaryCard';
import { AIReplyComposer } from '../AIReplyComposer/AIReplyComposer';
import { useEmailStore } from '../../store/emailStore';
import { useAIStore } from '../../store/aiStore';
import { Sparkles, Reply, Star, Archive, Trash2, Mail, RefreshCw, X, AlertCircle } from 'lucide-react';

interface EmailReaderProps {
  email: Email;
  thread: Email[];
  onClose?: () => void;
}

export const EmailReader: React.FC<EmailReaderProps> = ({ email, thread, onClose }) => {
  const { toggleStar, archiveEmail, deleteEmail } = useEmailStore();
  const { summary, isSummarizing, summarizeEmail } = useAIStore();
  const [showReplyComposer, setShowReplyComposer] = useState(false);
  const [showSummaryCard, setShowSummaryCard] = useState(true);

  const activeMessages = thread && thread.length > 0 ? thread : [email];

  const handleSummarize = () => {
    setShowSummaryCard(true);
    const combinedContent = activeMessages.map((m) => `${m?.sender?.name || m?.sender?.email || 'Sender'}: ${m?.body || ''}`).join('\n\n');
    summarizeEmail(combinedContent, email.messageId, email.threadId);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-950 overflow-y-auto p-6 space-y-6">
      {/* Reader Header Actions */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-base font-bold text-white leading-tight">{email.subject}</h2>
          <p className="text-xs text-slate-400 mt-1">
            Thread containing {activeMessages.length} message(s)
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* AI Summarize Button */}
          <button
            onClick={handleSummarize}
            disabled={isSummarizing}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 text-xs font-medium transition-all shadow-glow"
          >
            <Sparkles className={`w-3.5 h-3.5 ${isSummarizing ? 'animate-spin' : ''}`} />
            {isSummarizing ? 'Summarizing...' : 'AI Summarize Thread'}
          </button>

          {/* AI Reply Button */}
          <button
            onClick={() => setShowReplyComposer(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-xs font-semibold shadow-glow transition-all"
          >
            <Reply className="w-3.5 h-3.5" />
            AI Generate Reply
          </button>

          <div className="h-4 w-px bg-slate-800 mx-1" />

          {/* Quick Management Buttons */}
          <button
            onClick={() => toggleStar(email.messageId)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-amber-400 hover:bg-slate-800"
            title="Star Email"
          >
            <Star className={`w-4 h-4 ${email.isStarred ? 'fill-amber-400 text-amber-400' : ''}`} />
          </button>

          <button
            onClick={() => archiveEmail(email.messageId)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-blue-400 hover:bg-slate-800"
            title="Archive"
          >
            <Archive className="w-4 h-4" />
          </button>

          <button
            onClick={() => deleteEmail(email.messageId)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800"
            title="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </button>

          {onClose && (
            <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* AI Summary Card Widget */}
      {summary && showSummaryCard && (
        <AISummaryCard summary={summary} onClose={() => setShowSummaryCard(false)} />
      )}

      {/* AI Reply Composer Widget */}
      {showReplyComposer && (
        <AIReplyComposer
          emailContent={email.body}
          threadId={email.threadId}
          recipientEmail={email?.sender?.email || ''}
          subject={email.subject}
          onClose={() => setShowReplyComposer(false)}
        />
      )}

      {/* Thread Message Messages */}
      <EmailThread messages={activeMessages} onReplyMessage={() => setShowReplyComposer(true)} />
    </div>
  );
};
