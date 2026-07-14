/**
 * @license
 * Gym Management Portal - Day 2 Live Class
 * Main Application Root Component
 * 
 * Note for Students: Notice how App.tsx acts as the central conductor for our frontend architecture!
 * We manage state here (like active user role and selected membership plan) and pass those down
 * to our modular child components via React props.
 */

import React, { useState, useEffect } from 'react';
import { UserRole, ThemeMode } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutGym } from './components/AboutGym';
import { MembershipPlans } from './components/MembershipPlans';
import { DashboardPreview } from './components/DashboardPreview';
import { TrainerHighlights } from './components/TrainerHighlights';
import { RegistrationForm } from './components/RegistrationForm';
import { Footer } from './components/Footer';
import { LoginModal } from './components/LoginModal';

export default function App() {
  // We default to 'admin' so students can see the full operations overview immediately,
  // but they can click Trainer or Member in the navbar or login modal at any time!
  const [currentRole, setCurrentRole] = useState<UserRole>('admin');
  const [loginModalOpen, setLoginModalOpen] = useState<boolean>(false);
  const [selectedPlanForForm, setSelectedPlanForForm] = useState<'basic' | 'standard' | 'premium'>('standard');
  const [theme, setTheme] = useState<ThemeMode>('light');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <div 
      className={`min-h-screen flex flex-col font-sans selection:bg-blue-500 selection:text-white transition-colors duration-300 ${
        theme === 'dark' ? 'bg-slate-950 text-slate-100 dark' : 'bg-slate-50 text-slate-900'
      }`} 
      style={{ backgroundColor: theme === 'dark' ? '#020617' : '#f8fafc' }}
    >
      
      {/* 1. Top Navigation Bar */}
      <Navbar
        currentRole={currentRole}
        onRoleChange={setCurrentRole}
        onOpenLoginModal={() => setLoginModalOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        {/* 2. Hero Section explaining the gym/portal value */}
        <Hero theme={theme} />

        {/* 3. About Gym & Business Problem vs Solution */}
        <AboutGym theme={theme} />

        {/* 4. Membership Plans with interactive plan selector */}
        <MembershipPlans
          onSelectPlan={(planId) => setSelectedPlanForForm(planId)}
          theme={theme}
        />

        {/* 5. Interactive Role Dashboard Preview (Admin, Trainer, Member) */}
        <DashboardPreview
          currentRole={currentRole}
          onRoleChange={setCurrentRole}
          theme={theme}
        />

        {/* 6. Trainer Highlights */}
        <TrainerHighlights theme={theme} />

        {/* 7. Enrollment / Registration Form */}
        <RegistrationForm
          selectedPlanIdFromProps={selectedPlanForForm}
          theme={theme}
        />
      </main>

      {/* 8. Footer */}
      <Footer theme={theme} />

      {/* 9. Interactive Role Selection Modal */}
      <LoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        currentRole={currentRole}
        onSelectRole={setCurrentRole}
        theme={theme}
      />

    </div>
  );
}
