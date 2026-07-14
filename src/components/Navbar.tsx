/**
 * @license
 * Gym Management Portal - Day 2 Live Class
 * Top Navigation Bar Component
 * 
 * Note for Students: Notice how we use Tailwind CSS responsive utility classes (md:hidden, md:flex)
 * to switch between desktop navigation links and a mobile hamburger drawer!
 */

import React, { useState } from 'react';
import { Dumbbell, Menu, X, UserCheck, Shield, Award, Sparkles, Sun, Moon } from 'lucide-react';
import { UserRole, ThemeMode } from '../types';

interface NavbarProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  onOpenLoginModal: () => void;
  theme?: ThemeMode;
  onToggleTheme?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  onRoleChange,
  onOpenLoginModal,
  theme = 'light',
  onToggleTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Gym', href: '#about' },
    { label: 'Plans', href: '#plans' },
    { label: 'Dashboard Preview', href: '#dashboard' },
    { label: 'Trainers', href: '#trainers' },
    { label: 'Register', href: '#register' },
    { label: 'Contact', href: '#contact' },
  ];

  const getRoleBadge = () => {
    switch (currentRole) {
      case 'admin':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-600 border border-blue-500/20">
            <Shield className="w-3.5 h-3.5" /> Admin View
          </span>
        );
      case 'trainer':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
            <Award className="w-3.5 h-3.5" /> Trainer View
          </span>
        );
      case 'member':
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-500/10 text-orange-600 border border-orange-500/20">
            <UserCheck className="w-3.5 h-3.5" /> Member View
          </span>
        );
    }
  };

  return (
    <header className={`sticky top-0 z-50 border-b-4 shadow-lg transition-all duration-300 ${
      theme === 'dark' 
        ? 'bg-slate-950/95 backdrop-blur-md border-blue-600 text-slate-100 shadow-blue-950/20' 
        : 'bg-slate-900 border-blue-500 text-white'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Section */}
          <a href="#home" className="flex items-center gap-3 group focus:outline-none">
            <div className="w-10 h-10 rounded bg-blue-500 flex items-center justify-center shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform duration-200">
              <Dumbbell className="w-6 h-6 text-white transform -rotate-45" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-heading font-bold tracking-tight text-xl italic uppercase text-white">
                  PULSE<span className="text-lime-400">FIT</span>
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-blue-600/30 text-blue-400 font-bold uppercase tracking-widest border border-blue-500/30 hidden sm:inline-block">
                  DAY 2 UI
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">
                Gym Management Portal
              </p>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center space-x-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-bold text-slate-300 hover:text-white transition-colors uppercase tracking-wider py-1 relative hover:text-blue-400"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action Section (Role Switcher & Login CTA) */}
          <div className="hidden md:flex items-center gap-4">
            {/* Role indicator selector for Class Demo */}
            <div className="flex items-center gap-1.5 bg-slate-800 p-1.5 rounded-lg border border-slate-700">
              <span className="text-xs text-slate-400 pl-2 hidden lg:inline font-bold uppercase tracking-wider">Demo Role:</span>
              <button
                onClick={() => onRoleChange('admin')}
                className={`px-2.5 py-1 rounded font-bold text-xs uppercase tracking-wider transition-all ${
                  currentRole === 'admin'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-300 hover:bg-slate-700/60'
                }`}
                title="Switch to Admin Dashboard Preview"
              >
                Admin
              </button>
              <button
                onClick={() => onRoleChange('trainer')}
                className={`px-2.5 py-1 rounded font-bold text-xs uppercase tracking-wider transition-all ${
                  currentRole === 'trainer'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-300 hover:bg-slate-700/60'
                }`}
                title="Switch to Trainer Dashboard Preview"
              >
                Trainer
              </button>
              <button
                onClick={() => onRoleChange('member')}
                className={`px-2.5 py-1 rounded font-bold text-xs uppercase tracking-wider transition-all ${
                  currentRole === 'member'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-300 hover:bg-slate-700/60'
                }`}
                title="Switch to Member Dashboard Preview"
              >
                Member
              </button>
            </div>

            {/* Theme Toggle Button */}
            {onToggleTheme && (
              <button
                onClick={onToggleTheme}
                className={`p-2 rounded-lg border transition-all flex items-center justify-center gap-1.5 ${
                  theme === 'dark'
                    ? 'bg-slate-800 border-slate-700 text-lime-400 hover:bg-slate-750 hover:border-slate-600 shadow-sm'
                    : 'bg-slate-800 border-slate-700 text-amber-400 hover:bg-slate-750 hover:border-slate-600 shadow-sm'
                }`}
                title={theme === 'dark' ? "Switch to Light Theme" : "Switch to Dark Theme"}
                aria-label="Toggle Theme"
              >
                {theme === 'dark' ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>
            )}

            {/* Login button */}
            <button
              onClick={onOpenLoginModal}
              className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-full font-bold text-sm uppercase tracking-wider transition-all shadow-lg flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-lime-400" />
              <span>Login Demo</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex xl:hidden items-center gap-2">
            <div className="md:hidden">
              {getRoleBadge()}
            </div>
            {onToggleTheme && (
              <button
                onClick={onToggleTheme}
                className={`p-2 rounded-lg border transition-all flex items-center justify-center md:hidden ${
                  theme === 'dark'
                    ? 'bg-slate-800 border-slate-700 text-lime-400'
                    : 'bg-slate-800 border-slate-700 text-amber-400'
                }`}
                aria-label="Toggle Theme"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded bg-slate-800 text-slate-200 hover:text-white hover:bg-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-slate-900 border-t border-slate-800 px-4 pt-4 pb-6 space-y-4">
          {/* Mobile Nav Links */}
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded text-sm font-bold uppercase tracking-wider text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile Role Switcher for Students */}
          <div className="pt-3 border-t border-slate-800">
            <p className="text-xs font-bold text-slate-400 mb-2 uppercase tracking-widest">
              Switch Live Class Preview Role:
            </p>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => { onRoleChange('admin'); setMobileMenuOpen(false); }}
                className={`py-2 rounded text-xs font-bold uppercase tracking-wider text-center transition-all ${
                  currentRole === 'admin'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-slate-800 text-slate-300'
                }`}
              >
                Admin
              </button>
              <button
                onClick={() => { onRoleChange('trainer'); setMobileMenuOpen(false); }}
                className={`py-2 rounded text-xs font-bold uppercase tracking-wider text-center transition-all ${
                  currentRole === 'trainer'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-slate-800 text-slate-300'
                }`}
              >
                Trainer
              </button>
              <button
                onClick={() => { onRoleChange('member'); setMobileMenuOpen(false); }}
                className={`py-2 rounded text-xs font-bold uppercase tracking-wider text-center transition-all ${
                  currentRole === 'member'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-slate-800 text-slate-300'
                }`}
              >
                Member
              </button>
            </div>
          </div>

          {/* Mobile Theme Toggle Option */}
          {onToggleTheme && (
            <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-widest flex items-center gap-2">
                {theme === 'dark' ? <Sun className="w-4 h-4 text-lime-400" /> : <Moon className="w-4 h-4 text-amber-400" />}
                <span>Theme Mode: {theme === 'dark' ? 'Dark Mode (Premium)' : 'Light Mode'}</span>
              </span>
              <button
                onClick={() => { onToggleTheme(); setMobileMenuOpen(false); }}
                className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white uppercase tracking-wider border border-slate-700"
              >
                Switch to {theme === 'dark' ? 'Light' : 'Dark'}
              </button>
            </div>
          )}

          {/* Mobile Login Button */}
          <div className="pt-2">
            <button
              onClick={() => { onOpenLoginModal(); setMobileMenuOpen(false); }}
              className="w-full py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm uppercase tracking-wider shadow-lg flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-lime-400" />
              Open Portal Login Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
