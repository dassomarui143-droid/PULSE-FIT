/**
 * @license
 * Gym Management Portal - Day 2 Live Class
 * Login Demo & Role Selection Modal Component
 * 
 * Note for Students: Since Day 2 does not have a real authentication backend or database,
 * this UI modal lets users and class participants simulate logging into different roles!
 */

import React from 'react';
import { Shield, Award, UserCheck, Sparkles, CheckCircle2, Lock, ArrowRight } from 'lucide-react';
import { UserRole, ThemeMode } from '../types';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentRole: UserRole;
  onSelectRole: (role: UserRole) => void;
  theme?: ThemeMode;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  currentRole,
  onSelectRole,
  theme = 'light',
}) => {
  if (!isOpen) return null;

  const handleRoleClick = (role: UserRole) => {
    onSelectRole(role);
    onClose();
    // Scroll to dashboard preview
    const dash = document.getElementById('dashboard');
    if (dash) dash.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-lg w-full p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden">
        
        {/* Background ambient glow */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-blue-600/10 rounded-full blur-2xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-slate-400 hover:text-white transition-colors text-sm font-mono p-2"
          aria-label="Close modal"
        >
          ✕
        </button>

        {/* Header */}
        <div className="text-center space-y-2 mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-800 border border-slate-700 text-lime-400 font-bold text-xs uppercase tracking-widest">
            <Lock className="w-3.5 h-3.5 text-blue-500" />
            <span>Day 2 Demo Auth Simulator</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
            Select Your <span className="text-blue-500 italic">Preview Role</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 max-w-sm mx-auto font-normal">
            Choose a persona below to experience our interactive dashboard preview tailored for that specific user type.
          </p>
        </div>

        {/* Role Cards List */}
        <div className="space-y-3.5 mb-8">
          
          {/* Admin Role Card */}
          <button
            onClick={() => handleRoleClick('admin')}
            className={`w-full p-4 rounded-lg border text-left transition-all flex items-center justify-between group ${
              currentRole === 'admin'
                ? 'bg-blue-600/20 border-blue-500 ring-1 ring-blue-500 shadow-md'
                : 'bg-slate-800 border-slate-700 hover:border-slate-600 hover:bg-slate-750'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center font-bold shrink-0">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <div className="font-bold text-white text-sm uppercase tracking-wider flex items-center gap-2">
                  <span>Gym Administrator</span>
                  {currentRole === 'admin' && <span className="text-[10px] text-lime-400 font-bold bg-lime-400/10 px-1.5 py-0.5 rounded">● Active</span>}
                </div>
                <div className="text-xs text-slate-400 font-medium mt-0.5">
                  Manage members, trainers, check-in stats & financial reports
                </div>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0 ml-2" />
          </button>

          {/* Trainer Role Card */}
          <button
            onClick={() => handleRoleClick('trainer')}
            className={`w-full p-4 rounded-lg border text-left transition-all flex items-center justify-between group ${
              currentRole === 'trainer'
                ? 'bg-blue-600/20 border-blue-500 ring-1 ring-blue-500 shadow-md'
                : 'bg-slate-800 border-slate-700 hover:border-slate-600 hover:bg-slate-750'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center font-bold shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="font-bold text-white text-sm uppercase tracking-wider flex items-center gap-2">
                  <span>Fitness Coach & Trainer</span>
                  {currentRole === 'trainer' && <span className="text-[10px] text-lime-400 font-bold bg-lime-400/10 px-1.5 py-0.5 rounded">● Active</span>}
                </div>
                <div className="text-xs text-slate-400 font-medium mt-0.5">
                  View daily class schedule & log assigned athlete progress
                </div>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0 ml-2" />
          </button>

          {/* Member Role Card */}
          <button
            onClick={() => handleRoleClick('member')}
            className={`w-full p-4 rounded-lg border text-left transition-all flex items-center justify-between group ${
              currentRole === 'member'
                ? 'bg-blue-600/20 border-blue-500 ring-1 ring-blue-500 shadow-md'
                : 'bg-slate-800 border-slate-700 hover:border-slate-600 hover:bg-slate-750'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center font-bold shrink-0">
                <UserCheck className="w-6 h-6" />
              </div>
              <div>
                <div className="font-bold text-white text-sm uppercase tracking-wider flex items-center gap-2">
                  <span>Club Member (VIP / Pro)</span>
                  {currentRole === 'member' && <span className="text-[10px] text-lime-400 font-bold bg-lime-400/10 px-1.5 py-0.5 rounded">● Active</span>}
                </div>
                <div className="text-xs text-slate-400 font-medium mt-0.5">
                  Access digital QR turnstile pass, attendance streak & schedule
                </div>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0 ml-2" />
          </button>

        </div>

        {/* Footer Note */}
        <div className="pt-4 border-t border-slate-800 text-center">
          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 font-medium">
            <CheckCircle2 className="w-4 h-4 text-lime-400" />
            <span>No passwords required for Class Demo preview.</span>
          </div>
          <button
            onClick={onClose}
            className="mt-4 w-full py-3 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white text-xs font-bold uppercase tracking-wider border border-slate-700 transition-colors"
          >
            Stay in current ({currentRole.toUpperCase()}) role
          </button>
        </div>

      </div>
    </div>
  );
};
