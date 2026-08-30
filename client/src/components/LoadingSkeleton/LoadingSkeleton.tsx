import React from 'react';

export const EmailListSkeleton: React.FC = () => {
  return (
    <div className="space-y-2 p-3">
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800 animate-pulse">
          <div className="w-8 h-8 rounded-full bg-slate-800" />
          <div className="flex-1 space-y-2">
            <div className="flex items-center justify-between">
              <div className="w-1/4 h-3 bg-slate-800 rounded" />
              <div className="w-16 h-3 bg-slate-800 rounded" />
            </div>
            <div className="w-3/4 h-3 bg-slate-800/60 rounded" />
            <div className="w-full h-2.5 bg-slate-800/40 rounded" />
          </div>
        </div>
      ))}
    </div>
  );
};

export const EmailReaderSkeleton: React.FC = () => {
  return (
    <div className="p-6 space-y-6 animate-pulse">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="space-y-2 w-2/3">
          <div className="w-3/4 h-5 bg-slate-800 rounded" />
          <div className="w-1/2 h-3.5 bg-slate-800/60 rounded" />
        </div>
        <div className="flex gap-2">
          <div className="w-20 h-8 bg-slate-800 rounded-lg" />
          <div className="w-20 h-8 bg-slate-800 rounded-lg" />
        </div>
      </div>
      <div className="space-y-3">
        <div className="w-full h-4 bg-slate-800/60 rounded" />
        <div className="w-11/12 h-4 bg-slate-800/60 rounded" />
        <div className="w-4/5 h-4 bg-slate-800/60 rounded" />
        <div className="w-full h-4 bg-slate-800/40 rounded" />
      </div>
    </div>
  );
};
