import React from 'react';
import { SearchBar } from '../SearchBar/SearchBar';
import { useEmailStore } from '../../store/emailStore';
import { Sparkles, RefreshCw, CheckCircle2 } from 'lucide-react';

export const TopBar: React.FC = () => {
  const { fetchEmails, searchQuery, setSearchQuery, isLoading } = useEmailStore();

  const handleSearch = (q: string) => {
    setSearchQuery(q);
    fetchEmails(q);
  };

  return (
    <header className="h-16 bg-slate-900/60 border-b border-slate-800/80 px-6 flex items-center justify-between backdrop-blur-md sticky top-0 z-20">
      <div className="flex-1 max-w-2xl">
        <SearchBar onSearch={handleSearch} initialValue={searchQuery} />
      </div>

      <div className="flex items-center gap-4">
        {/* Refresh Control */}
        <button
          onClick={() => fetchEmails(searchQuery)}
          disabled={isLoading}
          className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors border border-slate-700/60"
          title="Refresh Inbox"
        >
          <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-indigo-400' : ''}`} />
        </button>

        {/* Sync Status Badge */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Gmail Synced</span>
        </div>
      </div>
    </header>
  );
};
