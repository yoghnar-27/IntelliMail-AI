import React from 'react';
import { Inbox, Search, MailCheck } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  description?: string;
  type?: 'inbox' | 'search' | 'thread';
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No Messages Found',
  description = 'Your inbox is completely clear or no messages matched your query.',
  type = 'inbox',
}) => {
  const Icon = type === 'search' ? Search : type === 'thread' ? MailCheck : Inbox;

  return (
    <div className="flex flex-col items-center justify-center p-12 text-center text-slate-400 space-y-3">
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-indigo-400 shadow-glow">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-sm font-semibold text-white">{title}</h3>
      <p className="text-xs text-slate-400 max-w-sm leading-relaxed">{description}</p>
    </div>
  );
};
