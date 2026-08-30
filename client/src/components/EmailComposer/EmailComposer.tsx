import React, { useState } from 'react';
import { useEmailStore } from '../../store/emailStore';
import { Send, X, Paperclip, AlertCircle, CheckCircle2 } from 'lucide-react';

interface EmailComposerProps {
  onClose?: () => void;
}

export const EmailComposer: React.FC<EmailComposerProps> = ({ onClose }) => {
  const { sendEmail, isSending } = useEmailStore();

  const [toInput, setToInput] = useState('');
  const [ccInput, setCcInput] = useState('');
  const [bccInput, setBccInput] = useState('');
  const [showCcBcc, setShowCcBcc] = useState(false);
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const to = toInput.split(',').map((s) => s.trim()).filter(Boolean);
    const cc = ccInput ? ccInput.split(',').map((s) => s.trim()).filter(Boolean) : undefined;
    const bcc = bccInput ? bccInput.split(',').map((s) => s.trim()).filter(Boolean) : undefined;

    if (to.length === 0) {
      setErrorMsg('Please specify at least one recipient email address.');
      return;
    }

    if (!subject.trim()) {
      setErrorMsg('Subject cannot be empty.');
      return;
    }

    if (!body.trim()) {
      setErrorMsg('Email content body cannot be empty.');
      return;
    }

    const ok = await sendEmail({ to, subject, body, cc, bcc });
    if (ok) {
      setSuccessMsg('Email successfully sent through Gmail API!');
      setTimeout(() => {
        if (onClose) onClose();
      }, 1200);
    } else {
      setErrorMsg('Failed to send email. Check credentials and retry.');
    }
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/95 p-6 shadow-2xl backdrop-blur-xl max-w-3xl mx-auto space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          New Email Message
        </h3>
        {onClose && (
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        {/* To Recipient */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-xs font-semibold text-slate-300">To Recipient(s)</label>
            <button
              type="button"
              onClick={() => setShowCcBcc(!showCcBcc)}
              className="text-[11px] text-indigo-400 hover:underline"
            >
              {showCcBcc ? 'Hide CC/BCC' : 'Add CC / BCC'}
            </button>
          </div>
          <input
            type="text"
            value={toInput}
            onChange={(e) => setToInput(e.target.value)}
            placeholder="recipient@example.com (comma separated)"
            className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        {/* Optional CC/BCC */}
        {showCcBcc && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-medium text-slate-400 mb-1 block">CC</label>
              <input
                type="text"
                value={ccInput}
                onChange={(e) => setCcInput(e.target.value)}
                placeholder="cc@example.com"
                className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="text-[11px] font-medium text-slate-400 mb-1 block">BCC</label>
              <input
                type="text"
                value={bccInput}
                onChange={(e) => setBccInput(e.target.value)}
                placeholder="bcc@example.com"
                className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        )}

        {/* Subject */}
        <div>
          <label className="text-xs font-semibold text-slate-300 mb-1 block">Subject</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Enter email subject line..."
            className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        {/* Body Text Area */}
        <div>
          <label className="text-xs font-semibold text-slate-300 mb-1 block">Message</label>
          <textarea
            rows={10}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Write your email body message here..."
            className="w-full bg-slate-950/80 border border-slate-800 rounded-xl p-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 leading-relaxed font-sans"
          />
        </div>

        {/* Error Feedback */}
        {errorMsg && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-950/40 border border-rose-500/30 text-rose-300 text-xs">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Success Feedback */}
        {successMsg && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Actions Bar */}
        <div className="flex items-center justify-end gap-3 pt-2">
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-700 text-xs font-medium text-slate-300 hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
          )}

          <button
            type="submit"
            disabled={isSending}
            className="flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-semibold text-xs shadow-glow transition-all disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>{isSending ? 'Sending via Gmail...' : 'Send Message'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
