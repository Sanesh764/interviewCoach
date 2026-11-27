import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { User, Mail, Shield } from 'lucide-react';

export const ProfilePage = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-6 bg-[#FFF4DE]">
      <div>
        <div className="inline-flex items-center gap-2 mb-2">
          <Badge variant="amber" size="sm" dot>Account Settings</Badge>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight font-display">Candidate Profile</h1>
        <p className="text-xs sm:text-sm text-stone-600 mt-1">Manage your candidate identity and authentication details</p>
      </div>

      <Card className="space-y-6">
        <div className="flex items-center space-x-4 pb-6 border-b border-[#E8D7B5]">
          <div className="w-14 h-14 rounded-2xl bg-stone-900 border-2 border-stone-800 flex items-center justify-center text-[#FFF4DE] text-xl font-bold shadow-warm-xs font-display">
            {user?.name ? user.name.charAt(0).toUpperCase() : <User className="w-6 h-6" />}
          </div>
          <div>
            <h3 className="text-lg font-bold text-stone-900 font-display">{user?.name || 'Candidate'}</h3>
            <p className="text-xs text-stone-500 font-mono">{user?.email || 'candidate@example.com'}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-[11px] font-semibold text-stone-600 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-amber-700" />
              Full Name
            </label>
            <div className="text-sm font-medium text-stone-900 bg-[#FAF3E3] p-3 rounded-xl border border-[#E8D7B5] shadow-inner-sm">
              {user?.name || 'Candidate'}
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-stone-600 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-amber-700" />
              Email Address
            </label>
            <div className="text-sm font-medium text-stone-900 bg-[#FAF3E3] p-3 rounded-xl border border-[#E8D7B5] font-mono shadow-inner-sm">
              {user?.email || 'candidate@example.com'}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[#E8D7B5] space-y-2">
          <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5 font-display">
            <Shield className="w-3.5 h-3.5 text-amber-700" />
            Security & Candidate Isolation
          </h4>
          <p className="text-xs text-stone-600 leading-relaxed">
            All your interview session data, voice recordings, and generated reports are isolated by your user ID with strict IDOR protections and encrypted database storage.
          </p>
        </div>
      </Card>
    </div>
  );
};
