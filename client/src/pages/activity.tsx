import React, { useEffect, useState } from 'react';
import { ProtectedRoute } from '../components/ProtectedRoute/ProtectedRoute';
import { AppShell } from '../components/AppShell/AppShell';
import { ActivityTimeline } from '../components/ActivityTimeline/ActivityTimeline';
import { activityAPI } from '../services/api';
import { Activity } from '../types';
import { History, RefreshCw } from 'lucide-react';

export default function ActivityPage() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadActivity = async () => {
    setIsLoading(true);
    try {
      const logs = await activityAPI.getActivity();
      setActivities(logs);
    } catch (err) {
      console.error('Failed to load activity history:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadActivity();
  }, []);

  return (
    <ProtectedRoute>
      <AppShell>
        <div className="h-full w-full bg-slate-950 p-6 overflow-y-auto max-w-4xl mx-auto space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
                <History className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">Activity History Audit Log</h1>
                <p className="text-xs text-slate-400">Track all email summaries, reply generations, sent emails, & management events</p>
              </div>
            </div>

            <button
              onClick={loadActivity}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-xs text-slate-300"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh Logs
            </button>
          </div>

          <ActivityTimeline activities={activities} />
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
