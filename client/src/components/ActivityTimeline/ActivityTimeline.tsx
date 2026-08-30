import React from 'react';
import { Activity } from '../../types';
import { Sparkles, Mail, Send, Star, Archive, Trash2, Search, Key, CheckCircle, AlertCircle } from 'lucide-react';

interface ActivityTimelineProps {
  activities: Activity[];
}

const getActionIcon = (action: string) => {
  switch (action) {
    case 'email_summarized':
      return <Sparkles className="w-4 h-4 text-indigo-400" />;
    case 'reply_generated':
      return <Sparkles className="w-4 h-4 text-purple-400" />;
    case 'email_sent':
      return <Send className="w-4 h-4 text-emerald-400" />;
    case 'star_email':
      return <Star className="w-4 h-4 text-amber-400" />;
    case 'archive_email':
      return <Archive className="w-4 h-4 text-blue-400" />;
    case 'delete_email':
      return <Trash2 className="w-4 h-4 text-rose-400" />;
    case 'search_performed':
      return <Search className="w-4 h-4 text-cyan-400" />;
    default:
      return <Mail className="w-4 h-4 text-slate-400" />;
  }
};

const formatActionText = (action: string) => {
  return action
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (l) => l.toUpperCase());
};

export const ActivityTimeline: React.FC<ActivityTimelineProps> = ({ activities }) => {
  if (!activities || activities.length === 0) {
    return (
      <div className="p-8 text-center text-slate-400 text-xs">
        No recorded activity history yet. Start performing actions in the dashboard to see live logs!
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {activities.map((act, index) => (
        <div key={index} className="flex gap-4 items-start p-3 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-colors">
          <div className="p-2 rounded-lg bg-slate-800 border border-slate-700">
            {getActionIcon(act.action)}
          </div>
          <div className="flex-1 space-y-1">
            <div className="flex items-center justify-between">
              <h5 className="text-xs font-semibold text-white flex items-center gap-2">
                {formatActionText(act.action)}
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-normal ${
                  act.status === 'success' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                }`}>
                  {act.status}
                </span>
              </h5>
              <span className="text-[11px] text-slate-500">
                {new Date(act.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
            {act.resourceId && (
              <p className="text-[11px] text-slate-400 font-mono">Resource ID: {act.resourceId}</p>
            )}
            {act.metadata && Object.keys(act.metadata).length > 0 && (
              <p className="text-[11px] text-slate-300 bg-slate-950/60 p-2 rounded border border-slate-800/80">
                {JSON.stringify(act.metadata)}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
