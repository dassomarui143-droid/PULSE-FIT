/**
 * @license
 * Gym Management Portal - Day 2 Live Class
 * Membership Plans Section Component
 * 
 * Note for Students: Notice the visual hierarchy here! We use ring borders, background gradients,
 * and a floating badge ("Most Popular 🔥") to make the Standard Pro tier stand out!
 */

import React from 'react';
import { Check, Sparkles, Shield, Zap } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data/mockData';
import { Plan, ThemeMode } from '../types';

interface MembershipPlansProps {
  onSelectPlan: (planId: 'basic' | 'standard' | 'premium') => void;
  theme?: ThemeMode;
}

export const MembershipPlans: React.FC<MembershipPlansProps> = ({ onSelectPlan, theme = 'light' }) => {
  const isDark = theme === 'dark';

  const handlePlanClick = (planId: string) => {
    onSelectPlan(planId as 'basic' | 'standard' | 'premium');
    // Scroll smoothly down to the registration form
    const registerSection = document.getElementById('register');
    if (registerSection) {
      registerSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="plans" className={`py-16 border-b transition-colors duration-300 ${
      isDark ? 'bg-slate-950 text-slate-100 border-slate-800' : 'bg-slate-50 text-slate-900 border-slate-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded font-bold text-xs uppercase tracking-widest ${
            isDark ? 'bg-slate-900 border border-slate-800 text-lime-400' : 'bg-slate-200 text-slate-700'
          }`}>
            <Zap className="w-3.5 h-3.5 text-blue-500" />
            <span>Transparent Membership Pricing</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tighter ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            Choose Your <span className="text-blue-500 italic">Path To Fitness</span>
          </h2>
          <p className={`text-base sm:text-lg max-w-xl mx-auto font-normal ${
            isDark ? 'text-slate-300' : 'text-slate-500'
          }`}>
            No hidden initiation fees. Switch plans or pause anytime with our automated digital portal.
          </p>
        </div>

        {/* 3-Column Plan Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {MEMBERSHIP_PLANS.map((plan) => {
            const isPopular = plan.isPopular;
            const isPremium = plan.id === 'premium';

            return (
              <div
                key={plan.id}
                className={`p-8 flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-1 relative ${
                  isPopular
                    ? isDark
                      ? 'border-l-8 border-blue-500 bg-slate-900 rounded-r-2xl border-t border-r border-b border-blue-500/50 shadow-xl shadow-blue-500/10 z-10 scale-105 lg:-my-4'
                      : 'border-l-8 border-blue-500 bg-blue-50 rounded-r-2xl border-t border-r border-b border-blue-200 shadow-xl z-10 scale-105 lg:-my-4'
                    : isDark
                    ? 'border-l-8 border-slate-700 hover:border-lime-400 transition-colors bg-slate-900/90 border-t border-r border-b border-slate-800 rounded-r-2xl shadow-sm'
                    : 'border-l-8 border-slate-300 hover:border-lime-400 transition-colors bg-white border-t border-r border-b border-slate-200 rounded-r-2xl shadow-sm'
                }`}
              >
                {/* Top Badge (e.g. Most Popular) */}
                {plan.badgeText && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span
                      className={`px-4 py-1 rounded text-xs font-bold uppercase tracking-widest shadow-md ${
                        isPopular
                          ? 'bg-blue-600 text-white'
                          : isPremium
                          ? 'bg-lime-500 text-slate-900 font-black'
                          : 'bg-slate-900 text-white'
                      }`}
                    >
                      {plan.badgeText}
                    </span>
                  </div>
                )}

                <div>
                  {/* Plan Name & Price */}
                  <div className={`text-center pb-6 border-b ${isDark ? 'border-slate-800' : (isPopular ? 'border-blue-200' : 'border-slate-200')}`}>
                    <h3 className={`text-2xl font-extrabold uppercase tracking-tight mb-2 ${
                      isDark ? 'text-white' : (isPopular ? 'text-blue-900' : 'text-slate-900')
                    }`}>{plan.name}</h3>
                    <p className={`text-xs min-h-[32px] font-medium ${
                      isDark ? 'text-slate-400' : (isPopular ? 'text-blue-700' : 'text-slate-500')
                    }`}>{plan.description}</p>
                    
                    <div className="mt-6 flex items-baseline justify-center gap-1">
                      <span className={`text-sm font-bold ${isDark ? 'text-slate-400' : (isPopular ? 'text-blue-700' : 'text-slate-400')}`}>$</span>
                      <span className={`text-5xl font-black tracking-tight ${isDark ? 'text-white' : (isPopular ? 'text-blue-900' : 'text-slate-900')}`}>
                        {plan.price}
                      </span>
                      <span className={`text-sm font-bold ${isDark ? 'text-slate-400' : (isPopular ? 'text-blue-700' : 'text-slate-400')}`}>{plan.billingPeriod}</span>
                    </div>
                  </div>

                  {/* Feature Checklist */}
                  <div className="pt-6 space-y-4">
                    <p className={`text-xs font-bold uppercase tracking-widest ${
                      isDark ? 'text-slate-400' : (isPopular ? 'text-blue-800' : 'text-slate-400')
                    }`}>
                      What's Included:
                    </p>
                    <ul className="space-y-3.5">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className={`flex items-start gap-3 text-sm ${
                          isDark ? 'text-slate-300' : (isPopular ? 'text-blue-900' : 'text-slate-600')
                        }`}>
                          <div
                            className={`w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5 font-bold ${
                              isPopular
                                ? 'bg-blue-500 text-white shadow-sm'
                                : isPremium
                                ? 'bg-lime-400 text-slate-900 shadow-sm'
                                : isDark
                                ? 'bg-slate-800 text-slate-300'
                                : 'bg-slate-200 text-slate-700'
                            }`}
                          >
                            <Check className="w-3 h-3 stroke-[3]" />
                          </div>
                          <span className={idx === 0 ? (isDark ? 'font-bold text-white' : 'font-bold text-slate-900') : ''}>
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* CTA Button */}
                <div className={`pt-8 mt-6 border-t ${isDark ? 'border-slate-800' : (isPopular ? 'border-blue-200' : 'border-slate-200')}`}>
                  <button
                    onClick={() => handlePlanClick(plan.id)}
                    className={`w-full py-3.5 rounded-lg font-black text-sm uppercase tracking-widest transition-all duration-200 shadow-lg flex items-center justify-center gap-2 group ${
                      isPopular
                        ? 'bg-blue-600 hover:bg-blue-500 text-white'
                        : isPremium
                        ? 'bg-lime-500 hover:bg-lime-400 text-slate-900'
                        : isDark
                        ? 'bg-slate-800 hover:bg-slate-750 text-white border border-slate-700'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    <span>Select {plan.name}</span>
                    <Sparkles className="w-4 h-4 group-hover:scale-125 transition-transform" />
                  </button>
                  <p className={`text-[11px] text-center mt-2 font-medium ${
                    isDark ? 'text-slate-400' : (isPopular ? 'text-blue-700' : 'text-slate-500')
                  }`}>
                    Clicking scrolls directly to enrollment form below
                  </p>
                </div>

              </div>
            );
          })}
        </div>

        {/* Student Educational Note */}
        <div className={`mt-16 border shadow-sm rounded-xl p-6 text-center max-w-2xl mx-auto transition-colors ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center justify-center gap-2 text-blue-500 font-bold uppercase tracking-wider text-xs mb-1">
            <Shield className="w-4 h-4" />
            <span>Frontend UI Architecture Tip</span>
          </div>
          <p className={`text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            In our Day 2 codebase, these plans are dynamically rendered from a clean array in <code className={`font-bold px-1.5 py-0.5 rounded ${
              isDark ? 'bg-slate-800 text-blue-400' : 'bg-slate-100 text-blue-600'
            }`}>mockData.ts</code>. Notice how we use conditional CSS classes to elevate the Popular card automatically!
          </p>
        </div>

      </div>
    </section>
  );
};
