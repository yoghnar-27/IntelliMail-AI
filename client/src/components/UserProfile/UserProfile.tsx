import React from 'react';
import { useAuthStore } from '../../store/authStore';
import { LogOut, User as UserIcon, ShieldCheck } from 'lucide-react';

export const UserProfile: React.FC = () => {
  const { user, logout } = useAuthStore();

  if (!user) return null;

  return (
    <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800">
      <div className="flex items-center gap-3">
        {user.profileImage ? (
          <img src={user.profileImage} alt={user.name || user.email || 'User'} className="w-9 h-9 rounded-full border border-indigo-500/40" />
        ) : (
          <div className="w-9 h-9 rounded-full bg-indigo-600/30 text-indigo-300 flex items-center justify-center font-bold text-sm">
            {(user.name || user.email || 'U').charAt(0).toUpperCase()}
          </div>
        )}
        <div className="overflow-hidden">
          <h4 className="text-xs font-semibold text-white truncate">{user.name || user.email || 'User'}</h4>
          <p className="text-[11px] text-slate-400 truncate flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-emerald-400 inline" />
            {user.email || ''}
          </p>
        </div>
      </div>

      <button
        onClick={logout}
        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
        title="Sign Out"
      >
        <LogOut className="w-4 h-4" />
      </button>
    </div>
  );
};
