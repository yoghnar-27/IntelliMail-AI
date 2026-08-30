import React, { useEffect, useState } from 'react';
import { ProtectedRoute } from '../components/ProtectedRoute/ProtectedRoute';
import { AppShell } from '../components/AppShell/AppShell';
import { useAuthStore } from '../store/authStore';
import { useAIStore } from '../store/aiStore';
import { ToneSelector } from '../components/ToneSelector/ToneSelector';
import { gmailAPI } from '../services/api';
import { Settings, ShieldCheck, Mail, Sparkles, LogOut, CheckCircle2, Lock } from 'lucide-react';

export default function SettingsPage() {
  const { user, logout } = useAuthStore();
  const { selectedTone, setSelectedTone } = useAIStore();
  const [gmailStatus, setGmailStatus] = useState<any>(null);
  const [disconnectMsg, setDisconnectMsg] = useState<string | null>(null);

  useEffect(() => {
    gmailAPI.getStatus().then(setGmailStatus).catch(console.error);
  }, []);

  const handleDisconnect = async () => {
    await gmailAPI.disconnect();
    setDisconnectMsg('Gmail account disconnected successfully.');
    setGmailStatus({ isConnected: false });
  };

  return (
    <ProtectedRoute>
      <AppShell>
        <div className="h-full w-full bg-slate-950 p-6 overflow-y-auto max-w-4xl mx-auto space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <div className="p-2.5 rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30">
              <Settings className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">Application Settings</h1>
              <p className="text-xs text-slate-400">Manage connected Gmail account, AI defaults, & security controls</p>
            </div>
          </div>

          {/* Connected Gmail Account Section */}
          <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Mail className="w-4 h-4 text-indigo-400" />
              Connected Gmail Account
            </h3>

            {gmailStatus?.isConnected ? (
              <div className="flex items-center justify-between p-4 rounded-xl bg-slate-900 border border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-white">{gmailStatus.email || user?.email}</h4>
                    <p className="text-[11px] text-emerald-400">Status: Active Google OAuth 2.0 Token Sync</p>
                  </div>
                </div>

                <button
                  onClick={handleDisconnect}
                  className="px-3 py-1.5 rounded-xl border border-rose-500/40 text-rose-300 hover:bg-rose-950/40 text-xs font-medium transition-colors"
                >
                  Disconnect Gmail
                </button>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-400">
                No active Gmail account connected. Re-authenticate via Google OAuth on the login screen.
              </div>
            )}
            {disconnectMsg && <p className="text-xs text-rose-400 font-medium">{disconnectMsg}</p>}
          </div>

          {/* AI Preferences */}
          <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              Gemini AI Preferences
            </h3>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-2">Default Reply Generation Tone</label>
              <ToneSelector selectedTone={selectedTone} onSelectTone={setSelectedTone} />
            </div>
          </div>

          {/* Security Information */}
          <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Security & Privacy Policy
            </h3>
            <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
              <p className="flex items-center gap-2">
                <Lock className="w-3.5 h-3.5 text-indigo-400" />
                <strong>Zero Password Policy:</strong> Password inputs are never requested or accepted.
              </p>
              <p className="flex items-center gap-2">
                <Lock className="w-3.5 h-3.5 text-indigo-400" />
                <strong>Encrypted Token Storage:</strong> Access and Refresh OAuth tokens are encrypted at rest using AES-256-CBC.
              </p>
              <p className="flex items-center gap-2">
                <Lock className="w-3.5 h-3.5 text-indigo-400" />
                <strong>Explicit Action Confirmation:</strong> No AI-generated message is ever sent without explicit user review and action.
              </p>
            </div>
          </div>
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
