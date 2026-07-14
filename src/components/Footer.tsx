/**
 * @license
 * Gym Management Portal - Day 2 Live Class
 * Footer Section Component
 * 
 * Note for Students: A clean, well-structured footer provides essential business contact details,
 * quick navigation jumps, and legal copyright notices. Notice the clean responsive 4-column grid!
 */

import React from 'react';
import { Dumbbell, Mail, Phone, MapPin, Instagram, Facebook, Twitter, Youtube, Sparkles, Heart } from 'lucide-react';
import { ThemeMode } from '../types';

interface FooterProps {
  theme?: ThemeMode;
}

export const Footer: React.FC<FooterProps> = ({ theme = 'light' }) => {
  return (
    <footer id="contact" className={`text-slate-300 pt-16 pb-12 border-t border-slate-800 transition-colors duration-300 ${
      theme === 'dark' ? 'bg-slate-950' : 'bg-slate-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Col 1: Club Brand & About */}
          <div className="space-y-4">
            <a href="#home" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-blue-600 flex items-center justify-center shadow-md">
                <Dumbbell className="w-5 h-5 text-white transform -rotate-45" />
              </div>
              <span className="font-extrabold text-xl tracking-tighter uppercase text-white">
                PULSE<span className="text-blue-500">FIT</span>
              </span>
            </a>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-normal">
              PulseFit is a modern, premium fitness club empowering athletes with high-energy coaching, state-of-the-art equipment, and automated digital scheduling.
            </p>
            <div className="pt-2 flex items-center gap-3 text-slate-400">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded bg-slate-800 hover:bg-slate-700 flex items-center justify-center hover:text-pink-500 transition-colors" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded bg-slate-800 hover:bg-slate-700 flex items-center justify-center hover:text-blue-500 transition-colors" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded bg-slate-800 hover:bg-slate-700 flex items-center justify-center hover:text-blue-400 transition-colors" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded bg-slate-800 hover:bg-slate-700 flex items-center justify-center hover:text-red-500 transition-colors" aria-label="YouTube">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Navigation */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Portal Navigation
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-medium">
              <li>
                <a href="#home" className="hover:text-blue-400 transition-colors">Home & Hero</a>
              </li>
              <li>
                <a href="#about" className="hover:text-blue-400 transition-colors">About Our Club</a>
              </li>
              <li>
                <a href="#plans" className="hover:text-blue-400 transition-colors">Membership Plans</a>
              </li>
              <li>
                <a href="#dashboard" className="hover:text-blue-400 transition-colors">Role Dashboard Preview</a>
              </li>
              <li>
                <a href="#trainers" className="hover:text-blue-400 transition-colors">Trainer Highlights</a>
              </li>
              <li>
                <a href="#register" className="hover:text-blue-400 transition-colors">Digital Enrollment Form</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact & Club Hours */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Contact & Location
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-400 font-medium">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                <span>742 Fitness Boulevard, Suite 100, Metro City, CA 90210</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-blue-500 shrink-0" />
                <span>+1 (800) 555-PULSE (7857)</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-blue-500 shrink-0" />
                <span>support@pulsefitportal.com</span>
              </li>
            </ul>
            <div className="pt-2 text-xs text-slate-500 font-medium">
              <strong className="text-slate-300 font-bold block mb-1">Standard Club Hours:</strong>
              Mon - Fri: 5:00 AM - 11:00 PM <br />
              Sat - Sun: 6:00 AM - 9:00 PM
            </div>
          </div>

          {/* Col 4: Live Class Notice */}
          <div className="space-y-4 bg-slate-800 p-6 rounded-xl border border-slate-700">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-blue-500/20 text-blue-400 font-bold text-[11px] uppercase tracking-wider">
              <Sparkles className="w-3 h-3" />
              <span>LIVE CLASS PROJECT</span>
            </div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Day 2 • Frontend Architecture
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed font-normal">
              This interactive application demonstrates clean UI design, responsive grid layouts, and role-based dashboard previews using static sample data.
            </p>
            <div className="text-[11px] text-lime-400 font-bold">
              ✓ No backend required <br />
              ✓ Beginner-friendly React code
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-medium">
          <div>
            © {new Date().getFullYear()} PulseFit Gym Management Portal. All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-blue-500 fill-current" />
            <span>for beginners learning frontend UI development.</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
