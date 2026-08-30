import React from 'react';
import { AISummary } from '../../types';
import { Sparkles, CheckCircle2, AlertCircle, Calendar, ListTodo } from 'lucide-react';

interface AISummaryCardProps {
  summary: AISummary;
  onClose?: () => void;
}

export const AISummaryCard: React.FC<AISummaryCardProps> = ({ summary, onClose }) => {
  return (
    <div className="relative overflow-hidden rounded-xl border border-indigo-500/30 bg-gradient-to-br from-indigo-950/40 via-slate-900/80 to-purple-950/40 p-5 shadow-xl backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-indigo-500/20 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-400">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              Gemini AI Summary & Insights
            </h3>
            <p className="text-xs text-indigo-300/70">Generated automatically from message thread context</p>
          </div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white text-xs px-2 py-1 rounded hover:bg-slate-800"
          >
            Close
          </button>
        )}
      </div>

      <div className="space-y-4 text-xs text-slate-200">
        {/* Short Executive Overview */}
        <div>
          <h4 className="font-medium text-indigo-300 mb-1 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />
            Executive Overview
          </h4>
          <p className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 text-slate-300 leading-relaxed">
            {summary.shortSummary}
          </p>
        </div>

        {/* Main Key Points */}
        {summary.mainPoints && summary.mainPoints.length > 0 && (
          <div>
            <h4 className="font-medium text-purple-300 mb-1.5 flex items-center gap-1.5">
              <ListTodo className="w-3.5 h-3.5 text-purple-400" />
              Key Discussion Points
            </h4>
            <ul className="space-y-1.5 pl-2">
              {summary.mainPoints.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-2 text-slate-300">
                  <span className="text-purple-400 font-bold">•</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Action Items & Deadlines */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
          {summary.actionItems && summary.actionItems.length > 0 && (
            <div className="bg-slate-900/40 p-3 rounded-lg border border-amber-500/20">
              <h4 className="font-medium text-amber-300 mb-1.5 flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                Action Items
              </h4>
              <ul className="space-y-1 text-slate-300">
                {summary.actionItems.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {summary.deadlines && summary.deadlines.length > 0 && (
            <div className="bg-slate-900/40 p-3 rounded-lg border border-rose-500/20">
              <h4 className="font-medium text-rose-300 mb-1.5 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-rose-400" />
                Key Deadlines & Dates
              </h4>
              <ul className="space-y-1 text-slate-300">
                {summary.deadlines.map((dl, idx) => (
                  <li key={idx} className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                    <span>{dl}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
