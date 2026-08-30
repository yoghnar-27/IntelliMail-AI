import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import { ProtectedRoute } from '../../components/ProtectedRoute/ProtectedRoute';
import { AppShell } from '../../components/AppShell/AppShell';
import { EmailReader } from '../../components/EmailReader/EmailReader';
import { EmailReaderSkeleton } from '../../components/LoadingSkeleton/LoadingSkeleton';
import { useEmailStore } from '../../store/emailStore';

export default function ThreadPage() {
  const router = useRouter();
  const { threadId } = router.query;
  const { activeThread, selectedEmail, fetchThread, isLoading } = useEmailStore();

  useEffect(() => {
    if (threadId && typeof threadId === 'string') {
      fetchThread(threadId);
    }
  }, [threadId]);

  const activeEmail = selectedEmail || (activeThread && activeThread[0]);

  return (
    <ProtectedRoute>
      <AppShell>
        <div className="h-full w-full bg-slate-950">
          {isLoading || !activeEmail ? (
            <EmailReaderSkeleton />
          ) : (
            <EmailReader
              email={activeEmail}
              thread={activeThread}
              onClose={() => router.push('/dashboard')}
            />
          )}
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
