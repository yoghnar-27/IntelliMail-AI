import React, { useState } from 'react';
import { Email } from '../../types';
import { ChevronDown, ChevronUp, Reply, Paperclip } from 'lucide-react';

interface EmailThreadProps {
  messages: Email[];
  onReplyMessage?: (msg: Email) => void;
}

export const EmailThread: React.FC<EmailThreadProps> = ({ messages, onReplyMessage }) => {
  const [collapsedMap, setCollapsedMap] = useState<Record<string, boolean>>({});

  const toggleCollapse = (id: string) => {
    setCollapsedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-4">
      {messages.map((msg, index) => {
        const isCollapsed = collapsedMap[msg.messageId] ?? (index < messages.length - 1);
        return (
          <div
            key={msg.messageId}
            className="rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden transition-all"
          >
            {/* Header / Collapse Bar */}
            <div
              onClick={() => toggleCollapse(msg.messageId)}
              className="flex items-center justify-between p-4 cursor-pointer hover:bg-slate-800/50 transition-colors border-b border-slate-800/40"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-indigo-600/30 text-indigo-300 flex items-center justify-center font-bold text-xs">
                  {(msg?.sender?.name || msg?.sender?.email || '?').charAt(0).toUpperCase()}
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white">{msg?.sender?.name || msg?.sender?.email || 'Unknown Sender'}</h4>
                  <p className="text-[11px] text-slate-400">To: {msg?.recipients?.to ? (Array.isArray(msg.recipients.to) ? msg.recipients.to.join(', ') : msg.recipients.to) : ''}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-slate-400">
                <span className="text-[11px]">
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
                {isCollapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
              </div>
            </div>

            {/* Expanded Body */}
            {!isCollapsed && (
              <div className="p-4 space-y-4 text-xs text-slate-200 leading-relaxed font-sans border-t border-slate-800/30 bg-slate-950/40">
                <div className="whitespace-pre-wrap">{msg.body}</div>

                {/* Attachments */}
                {msg.attachments && msg.attachments.length > 0 && (
                  <div className="pt-3 border-t border-slate-800 space-y-2">
                    <p className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
                      <Paperclip className="w-3.5 h-3.5" /> Attachments ({msg.attachments.length})
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {msg.attachments.map((att, i) => (
                        <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300">
                          <span className="font-medium">{att.filename}</span>
                          <span className="text-[10px] text-slate-500">({Math.round(att.size / 1024)} KB)</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quick Reply CTA */}
                {onReplyMessage && (
                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => onReplyMessage(msg)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-indigo-300 border border-slate-700 transition-colors"
                    >
                      <Reply className="w-3.5 h-3.5" />
                      Reply to this message
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
