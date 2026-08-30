import React from 'react';
import Link from 'next/router';
import { useRouter } from 'next/router';
import { useEmailStore } from '../../store/emailStore';
import { UserProfile } from '../UserProfile/UserProfile';
import { Inbox, Star, Send, Search, History, Settings, Plus, Sparkles, Mail } from 'lucide-react';

export const Sidebar: React.FC = () => {
  const router = useRouter();
  const { activeFilter, setActiveFilter, emails } = useEmailStore();

  const unreadCount = emails.filter((e) => !e.isRead).length;

  const navItems = [
    { id: 'inbox', label: 'Inbox', icon: Inbox, badge: unreadCount > 0 ? unreadCount : null },
    { id: 'starred', label: 'Starred', icon: Star },
    { id: 'sent', label: 'Sent', icon: Send },
  ];

  return (
    <aside className="w-64 bg-slate-900/90 border-r border-slate-800 flex flex-col justify-between p-4 min-h-screen backdrop-blur-lg">
      <div className="space-y-6">
        {/* Brand Header */}
        <div className="flex items-center gap-3 px-2">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white shadow-glow">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-base font-bold text-white tracking-tight">IntelliMail AI</h1>
            <p className="text-[11px] text-indigo-400 font-medium">Smart Gmail Assistant</p>
          </div>
        </div>

        {/* Compose New Email Button */}
        <button
          onClick={() => router.push('/compose')}
          className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-medium text-xs shadow-glow transition-all duration-200"
        >
          <Plus className="w-4 h-4" />
          <span>Compose New Email</span>
        </button>

        {/* Main Inbox Nav */}
        <div className="space-y-1">
          <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">Mailboxes</p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = router.pathname === '/dashboard' && activeFilter === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveFilter(item.id as any);
                  if (router.pathname !== '/dashboard') {
                    router.push('/dashboard');
                  }
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] bg-indigo-500 text-white font-bold">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Tools & History Nav */}
        <div className="space-y-1 pt-4 border-t border-slate-800">
          <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">Tools & Analytics</p>

          <button
            onClick={() => router.push('/search')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-medium transition-colors ${
              router.pathname === '/search' ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30' : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
            }`}
          >
            <Search className="w-4 h-4" />
            <span>Advanced Search</span>
          </button>

          <button
            onClick={() => router.push('/activity')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-medium transition-colors ${
              router.pathname === '/activity' ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30' : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
            }`}
          >
            <History className="w-4 h-4" />
            <span>Activity History</span>
          </button>

          <button
            onClick={() => router.push('/settings')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-medium transition-colors ${
              router.pathname === '/settings' ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30' : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Account Settings</span>
          </button>
        </div>
      </div>

      {/* User Footer */}
      <div className="pt-4 border-t border-slate-800">
        <UserProfile />
      </div>
    </aside>
  );
};
