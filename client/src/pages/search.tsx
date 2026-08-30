import React, { useState } from 'react';
import { ProtectedRoute } from '../components/ProtectedRoute/ProtectedRoute';
import { AppShell } from '../components/AppShell/AppShell';
import { EmailList } from '../components/EmailList/EmailList';
import { EmailReader } from '../components/EmailReader/EmailReader';
import { SearchBar } from '../components/SearchBar/SearchBar';
import { useEmailStore } from '../store/emailStore';
import { Search, Filter } from 'lucide-react';

export default function SearchPage() {
  const { emails, selectedEmail, activeThread, isLoading, fetchEmails, selectEmail, toggleStar } = useEmailStore();
  const [activeQuery, setActiveQuery] = useState('');

  const handleSearch = (q: string) => {
    setActiveQuery(q);
    fetchEmails(q);
  };

  return (
    <ProtectedRoute>
      <AppShell>
        <div className="flex h-full w-full overflow-hidden">
          <div className={`${selectedEmail ? 'w-full md:w-5/12' : 'w-full'} flex flex-col h-full bg-slate-950 p-6 space-y-4`}>
            <div className="flex items-center gap-2">
              <Search className="w-5 h-5 text-indigo-400" />
              <h2 className="text-base font-bold text-white">Gmail Search Console</h2>
            </div>

            <SearchBar onSearch={handleSearch} initialValue={activeQuery} />

            <div className="flex-1 overflow-y-auto pt-2">
              <EmailList
                emails={emails}
                selectedEmail={selectedEmail}
                isLoading={isLoading}
                onSelectEmail={selectEmail}
                onToggleStar={(e, id) => {
                  e.stopPropagation();
                  toggleStar(id);
                }}
              />
            </div>
          </div>

          {selectedEmail && (
            <div className="hidden md:flex flex-1 h-full bg-slate-950 border-l border-slate-900">
              <EmailReader
                email={selectedEmail}
                thread={activeThread}
                onClose={() => selectEmail(null)}
              />
            </div>
          )}
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
