import React, { useEffect } from 'react';
import { ProtectedRoute } from '../components/ProtectedRoute/ProtectedRoute';
import { AppShell } from '../components/AppShell/AppShell';
import { EmailList } from '../components/EmailList/EmailList';
import { EmailReader } from '../components/EmailReader/EmailReader';
import { EmptyState } from '../components/EmptyState/EmptyState';
import { useEmailStore } from '../store/emailStore';
import { Mail } from 'lucide-react';

export default function DashboardPage() {
  const { emails, selectedEmail, activeThread, isLoading, fetchEmails, selectEmail, toggleStar } = useEmailStore();

  useEffect(() => {
    fetchEmails();
  }, []);

  const handleToggleStar = (e: React.MouseEvent, messageId: string) => {
    e.stopPropagation();
    toggleStar(messageId);
  };

  return (
    <ProtectedRoute>
      <AppShell>
        <div className="flex h-full w-full overflow-hidden">
          {/* Email List Column */}
          <div className={`${selectedEmail ? 'w-full md:w-5/12 lg:w-4/12' : 'w-full'} border-r border-slate-800 flex flex-col h-full bg-slate-950/90`}>
            <div className="p-4 border-b border-slate-800/80 flex items-center justify-between">
              <h2 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                <Mail className="w-4 h-4 text-indigo-400" />
                Inbox Messages ({emails.length})
              </h2>
            </div>
            <div className="flex-1 overflow-y-auto">
              <EmailList
                emails={emails}
                selectedEmail={selectedEmail}
                isLoading={isLoading}
                onSelectEmail={selectEmail}
                onToggleStar={handleToggleStar}
              />
            </div>
          </div>

          {/* Email Reader View Pane */}
          {selectedEmail ? (
            <div className="hidden md:flex flex-1 h-full bg-slate-950">
              <EmailReader
                email={selectedEmail}
                thread={activeThread}
                onClose={() => selectEmail(null)}
              />
            </div>
          ) : (
            <div className="hidden md:flex flex-1 items-center justify-center h-full bg-slate-950/40 border-l border-slate-900">
              <EmptyState
                title="Select an Email Thread"
                description="Click on any email in the list on the left to read full messages, view AI summaries, and generate replies."
                type="inbox"
              />
            </div>
          )}
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
