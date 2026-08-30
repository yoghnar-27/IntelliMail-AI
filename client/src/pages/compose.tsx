import React from 'react';
import { useRouter } from 'next/router';
import { ProtectedRoute } from '../components/ProtectedRoute/ProtectedRoute';
import { AppShell } from '../components/AppShell/AppShell';
import { EmailComposer } from '../components/EmailComposer/EmailComposer';

export default function ComposePage() {
  const router = useRouter();

  return (
    <ProtectedRoute>
      <AppShell>
        <div className="h-full w-full bg-slate-950 p-6 overflow-y-auto">
          <EmailComposer onClose={() => router.push('/dashboard')} />
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
