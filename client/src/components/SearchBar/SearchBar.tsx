import React, { useState } from 'react';
import { Search, X, SlidersHorizontal } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  initialValue?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  placeholder = 'Search emails, senders, keywords (e.g. from:sarah subject:roadmap)...',
  initialValue = '',
}) => {
  const [query, setQuery] = useState(initialValue);
  const [showOperators, setShowOperators] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  const handleClear = () => {
    setQuery('');
    onSearch('');
  };

  const appendOperator = (op: string) => {
    const updated = query ? `${query} ${op}` : op;
    setQuery(updated);
    onSearch(updated);
  };

  return (
    <div className="relative w-full max-w-2xl">
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <Search className="absolute left-3.5 w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-slate-900/80 border border-slate-800 rounded-xl pl-10 pr-20 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
        />
        <div className="absolute right-2 flex items-center gap-1">
          {query && (
            <button
              type="button"
              onClick={handleClear}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowOperators(!showOperators)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-400 hover:bg-slate-800"
            title="Gmail Filter Operators"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>

      {/* Gmail Search Operator Shortcuts */}
      {showOperators && (
        <div className="absolute top-12 left-0 w-full p-3 rounded-xl bg-slate-900 border border-slate-800 shadow-2xl z-30 space-y-2 text-xs">
          <p className="text-[11px] font-semibold text-indigo-400">Supported Gmail Search Operators</p>
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: 'is:unread', query: 'is:unread' },
              { label: 'is:starred', query: 'is:starred' },
              { label: 'has:attachment', query: 'has:attachment' },
              { label: 'from:', query: 'from:' },
              { label: 'subject:', query: 'subject:' },
              { label: 'after:2026/08/01', query: 'after:2026/08/01' },
            ].map((op) => (
              <button
                key={op.label}
                onClick={() => appendOperator(op.query)}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-indigo-600/30 hover:text-indigo-300 text-slate-300 text-[11px] border border-slate-700/60"
              >
                {op.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
