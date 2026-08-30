import React from 'react';
import { Email } from '../../types';
import { Star, Paperclip, CheckCircle } from 'lucide-react';

interface EmailRowProps {
  email: Email;
  isSelected: boolean;
  onSelect: (email: Email) => void;
  onToggleStar: (e: React.MouseEvent, messageId: string) => void;
}

export const EmailRow: React.FC<EmailRowProps> = ({ email, isSelected, onSelect, onToggleStar }) => {
  const formatTime = (ts: string) => {
    const d = new Date(ts);
    const now = new Date();
    if (d.toDateString() === now.toDateString()) {
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    return d.toLocaleDateString([], { month: 'short', day: 'numeric' });
  };

  return (
    <div
      onClick={() => onSelect(email)}
      className={`group relative flex items-center gap-3 p-3.5 rounded-xl border transition-all cursor-pointer ${
        isSelected
          ? 'bg-indigo-600/15 border-indigo-500/40 shadow-glow'
          : email.isRead
          ? 'bg-slate-900/40 border-slate-800/80 hover:bg-slate-800/60'
          : 'bg-slate-900/90 border-slate-700/80 hover:bg-slate-800/90 font-medium'
      }`}
    >
      {/* Unread Indicator Bar */}
      {!email.isRead && (
        <span className="absolute left-0 top-3 bottom-3 w-1 bg-indigo-500 rounded-r-full" />
      )}

      {/* Star Action */}
      <button
        onClick={(e) => onToggleStar(e, email.messageId)}
        className="p-1 rounded-lg text-slate-500 hover:text-amber-400 transition-colors"
      >
        <Star className={`w-4 h-4 ${email.isStarred ? 'fill-amber-400 text-amber-400' : ''}`} />
      </button>

      {/* Sender Avatar */}
      <div className="w-8 h-8 rounded-full bg-slate-800 text-slate-300 flex items-center justify-center font-bold text-xs border border-slate-700">
        {(email?.sender?.name || email?.sender?.email || '?').charAt(0).toUpperCase()}
      </div>

      {/* Content Body */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <h4 className={`text-xs truncate ${email.isRead ? 'text-slate-300 font-normal' : 'text-white font-semibold'}`}>
            {email?.sender?.name || email?.sender?.email || 'Unknown Sender'}
          </h4>
          <span className="text-[11px] text-slate-500 font-normal">{formatTime(email.timestamp)}</span>
        </div>

        <p className={`text-xs truncate ${email.isRead ? 'text-slate-400' : 'text-slate-200 font-medium'}`}>
          {email.subject}
        </p>

        <p className="text-[11px] text-slate-500 truncate mt-0.5">{email.preview}</p>
      </div>

      {/* Badges & Attachments */}
      <div className="flex items-center gap-2">
        {email.attachments && email.attachments.length > 0 && (
          <Paperclip className="w-3.5 h-3.5 text-slate-400" />
        )}
      </div>
    </div>
  );
};
