/**
 * @license
 * Gym Management Portal - Day 2 Live Class
 * Hero Section Component
 * 
 * Note for Students: Notice the use of high-contrast typography, balanced negative space,
 * and clear Call To Action (CTA) buttons that guide visitors directly into the funnel!
 */

import React from 'react';
import { ArrowRight, CheckCircle2, Zap, Trophy, Users, Calendar } from 'lucide-react';
import { ThemeMode } from '../types';

interface HeroProps {
  theme?: ThemeMode;
}

export const Hero: React.FC<HeroProps> = ({ theme = 'light' }) => {
  return (
    <section id="home" className={`relative overflow-hidden py-16 lg:py-20 border-b transition-colors duration-300 ${
      theme === 'dark' ? 'bg-slate-950 text-white border-slate-800/80' : 'bg-slate-900 text-white border-slate-800'
    }`}>
      
      {/* Background ambient lighting effects & Elite Watermark */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-30 select-none pointer-events-none hidden lg:block z-0">
        <div className="text-9xl font-black text-slate-800 italic uppercase">#ELITE</div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text Content & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Live Class Day 2 Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded bg-slate-800 border border-blue-500/40 text-blue-400 text-xs font-bold uppercase tracking-widest shadow-inner">
              <Zap className="w-3.5 h-3.5 text-lime-400" />
              <span>Day 2 Live Class • UI & Frontend Architecture</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight uppercase tracking-tighter">
              Transform Your <br className="hidden sm:inline" />
              <span className="text-blue-500 italic">
                Fitness Journey
              </span> With One Portal
            </h1>

            {/* Supporting Text */}
            <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Say goodbye to messy WhatsApp groups, spreadsheets, and lost workout records. 
              Our modern Gym Management Portal unites <strong className="text-white font-bold">Members, Trainers, and Admins</strong> in one seamless, high-energy digital hub.
            </p>

            {/* Feature Bullet checkmarks */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 max-w-xl mx-auto lg:mx-0 text-sm text-slate-300 font-bold uppercase tracking-wider text-xs">
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-lime-400 shrink-0" />
                <span>Instant Slot Booking</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" />
                <span>Trainer Progress Logs</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-lime-400 shrink-0" />
                <span>Zero Manual Spreadsheets</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <a
                href="#register"
                className="w-full sm:w-auto border-2 border-lime-400 text-lime-400 hover:bg-lime-400 hover:text-slate-900 px-8 py-3 rounded font-bold text-sm uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-2 group"
              >
                <span>Join Now</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              
              <a
                href="#plans"
                className="w-full sm:w-auto bg-slate-800 text-slate-300 hover:text-white px-8 py-3 rounded font-bold text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2"
              >
                <span>View Plans</span>
              </a>
            </div>

            {/* Student learning note */}
            <div className="pt-4 text-xs text-slate-400 border-t border-slate-800 max-w-md mx-auto lg:mx-0 font-medium">
              💡 <strong className="text-slate-300 font-bold">Student Note:</strong> Notice how the primary button uses bold electric styling, while the secondary button uses clean outline styling!
            </div>

          </div>

          {/* Right Column: Fitness Hero Image & Floating Stats Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer decorative frame */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-500 to-lime-400 rounded-2xl blur-md opacity-30 group-hover:opacity-100 transition duration-1000"></div>
              
              {/* Image Container */}
              <div className="relative rounded-xl overflow-hidden shadow-2xl border border-slate-700 bg-slate-800 aspect-[4/5] sm:aspect-[1/1] lg:aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80"
                  alt="High energy fitness gym training"
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                />
                
                {/* Dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/30 to-transparent"></div>

                {/* Floating Badge 1: Active Community */}
                <div className="absolute top-4 left-4 bg-slate-900/95 backdrop-blur-md px-4 py-2.5 rounded-lg border border-slate-700 shadow-xl flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">Active Club Members</div>
                    <div className="text-sm font-black text-white flex items-center gap-1">
                      428+ Members <span className="text-lime-400 text-xs italic">● Active</span>
                    </div>
                  </div>
                </div>

                {/* Floating Badge 2: Daily Workouts */}
                <div className="absolute bottom-6 right-4 bg-slate-900/95 backdrop-blur-md px-4 py-3 rounded-lg border border-blue-500/40 shadow-2xl flex items-center gap-3 max-w-[240px]">
                  <div className="w-10 h-10 rounded bg-lime-400/20 text-lime-400 flex items-center justify-center font-bold shrink-0">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">Digital Workflow</div>
                    <div className="text-sm font-black text-lime-400">100% Automated</div>
                    <div className="text-[11px] text-slate-400">No manual excel tracking</div>
                  </div>
                </div>

                {/* Bottom title inside hero image */}
                <div className="absolute bottom-4 left-4 right-32 hidden sm:block">
                  <span className="text-xs uppercase tracking-widest font-bold text-slate-400">Premium Gym Hub</span>
                  <p className="text-sm font-black uppercase text-white tracking-tight">Powering Next-Gen Athletes</p>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
