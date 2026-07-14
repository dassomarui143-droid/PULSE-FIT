/**
 * @license
 * Gym Management Portal - Day 2 Live Class
 * About Gym & Business Value Section Component
 * 
 * Note for Students: In this section, we clearly demonstrate the real-world Business Problem!
 * Why did the gym need a frontend web portal? By comparing old manual methods (Excel/WhatsApp)
 * with our new digital hub, we show the ROI (Return on Investment) of good UX design!
 */

import React from 'react';
import { 
  MessageSquare, 
  FileSpreadsheet, 
  Calendar, 
  TrendingUp, 
  CheckCircle, 
  XCircle, 
  ShieldCheck, 
  Clock, 
  Activity, 
  Smartphone 
} from 'lucide-react';
import { BUSINESS_PROBLEM_COMPARISON } from '../data/mockData';
import { ThemeMode } from '../types';

interface AboutGymProps {
  theme?: ThemeMode;
}

export const AboutGym: React.FC<AboutGymProps> = ({ theme = 'light' }) => {
  const isDark = theme === 'dark';

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'MessageSquare': return <MessageSquare className="w-5 h-5 text-blue-500" />;
      case 'FileSpreadsheet': return <FileSpreadsheet className="w-5 h-5 text-emerald-500" />;
      case 'Calendar': return <Calendar className="w-5 h-5 text-orange-500" />;
      case 'TrendingUp': return <TrendingUp className="w-5 h-5 text-purple-500" />;
      default: return <Activity className="w-5 h-5 text-blue-500" />;
    }
  };

  return (
    <section id="about" className={`py-16 border-b transition-colors duration-300 ${
      isDark ? 'bg-slate-950 text-slate-100 border-slate-800' : 'bg-slate-50 text-slate-900 border-slate-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded font-bold text-xs uppercase tracking-widest ${
            isDark ? 'bg-slate-900 border border-slate-800 text-lime-400' : 'bg-slate-200 text-slate-700'
          }`}>
            <span>Why PulseFit Portal?</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tighter ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            From Manual Spreadsheet Chaos <br className="hidden sm:inline" />
            <span className="text-blue-500 italic">To One Organized Web App</span>
          </h2>
          <p className={`text-lg leading-relaxed font-normal ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>
            Managing a modern fitness club shouldn't feel like a full-time administrative nightmare. 
            Here is how our frontend portal transforms operations for <strong className={isDark ? 'text-white font-bold' : 'text-slate-900 font-bold'}>Admins, Trainers, and Members</strong>.
          </p>
        </div>

        {/* Before vs After Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
          
          {/* Old Way Card */}
          <div className={`rounded-xl p-8 border shadow-sm relative overflow-hidden group hover:shadow-md transition-all ${
            isDark ? 'bg-slate-900 border-slate-800 text-slate-200' : 'bg-white border-slate-200'
          }`}>
            <div className={`absolute top-0 right-0 text-xs font-bold uppercase tracking-widest px-4 py-1 rounded-bl-lg border-l border-b flex items-center gap-1.5 ${
              isDark ? 'bg-slate-800 text-slate-400 border-slate-700' : 'bg-slate-100 text-slate-600 border-slate-200'
            }`}>
              <XCircle className="w-4 h-4 text-slate-500" />
              <span>The Old Manual Way</span>
            </div>

            <h3 className={`text-xl font-extrabold mb-2 mt-2 uppercase tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Excel Spreadsheets & WhatsApp
            </h3>
            <p className={`text-sm mb-6 font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Before Day 2, the club suffered from administrative friction and disconnected tools:
            </p>

            <ul className={`space-y-3 text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              <li className={`p-4 border-l-4 rounded-r-lg flex items-start gap-3 ${
                isDark ? 'border-slate-700 bg-slate-950/80' : 'border-slate-300 bg-slate-50'
              }`}>
                <div className={`w-6 h-6 rounded flex items-center justify-center shrink-0 font-bold text-xs ${
                  isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-200 text-slate-700'
                }`}>✕</div>
                <div>
                  <strong className={`font-bold uppercase text-xs tracking-wider block ${isDark ? 'text-white' : 'text-slate-900'}`}>Lost Member Information</strong> 
                  <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Important health goals and workout history buried in paper files or deleted text messages.</span>
                </div>
              </li>
              <li className={`p-4 border-l-4 rounded-r-lg flex items-start gap-3 ${
                isDark ? 'border-slate-700 bg-slate-950/80' : 'border-slate-300 bg-slate-50'
              }`}>
                <div className={`w-6 h-6 rounded flex items-center justify-center shrink-0 font-bold text-xs ${
                  isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-200 text-slate-700'
                }`}>✕</div>
                <div>
                  <strong className={`font-bold uppercase text-xs tracking-wider block ${isDark ? 'text-white' : 'text-slate-900'}`}>Scheduling Confusion</strong> 
                  <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Double-booked trainers and classes exceeding room capacity without real-time notices.</span>
                </div>
              </li>
              <li className={`p-4 border-l-4 rounded-r-lg flex items-start gap-3 ${
                isDark ? 'border-slate-700 bg-slate-950/80' : 'border-slate-300 bg-slate-50'
              }`}>
                <div className={`w-6 h-6 rounded flex items-center justify-center shrink-0 font-bold text-xs ${
                  isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-200 text-slate-700'
                }`}>✕</div>
                <div>
                  <strong className={`font-bold uppercase text-xs tracking-wider block ${isDark ? 'text-white' : 'text-slate-900'}`}>Payment Tracking Friction</strong> 
                  <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Manual Excel checks leading to awkward conversations and delayed renewals.</span>
                </div>
              </li>
            </ul>
          </div>

          {/* New Way Card (Electric Blue / Lime Green High Energy Vibe) */}
          <div className="bg-slate-900 text-white rounded-xl p-8 border-2 border-blue-500 shadow-xl relative overflow-hidden group hover:border-lime-400 transition-all">
            <div className="absolute top-0 right-0 bg-blue-500 text-white text-xs font-bold uppercase tracking-widest px-4 py-1 rounded-bl-lg shadow-sm flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-lime-400" />
              <span>The PulseFit Portal</span>
            </div>

            <h3 className="text-xl font-extrabold text-white mb-2 mt-2 uppercase tracking-tight flex items-center gap-2">
              One Organized Digital Hub <span className="text-xs bg-blue-500/20 text-lime-400 border border-blue-500/40 px-2 py-0.5 rounded font-bold italic">100% Efficient</span>
            </h3>
            <p className="text-slate-400 text-sm mb-6 font-medium">
              Our live class solution centralizes all workflows into clean, interactive dashboards:
            </p>

            <ul className="space-y-3 text-sm text-slate-200">
              <li className="p-4 border-l-4 border-blue-500 bg-slate-800/80 rounded-r-lg flex items-start gap-3">
                <div className="w-6 h-6 rounded bg-blue-500/20 text-blue-400 border border-blue-500/40 flex items-center justify-center shrink-0 font-bold text-xs">✓</div>
                <div>
                  <strong className="text-white font-bold uppercase text-xs tracking-wider block">Unified Member Profiles</strong> 
                  <span className="text-slate-400 text-xs">Digital cards, instant streak counters, and assigned trainer workout logs at a glance.</span>
                </div>
              </li>
              <li className="p-4 border-l-4 border-lime-400 bg-slate-800/80 rounded-r-lg flex items-start gap-3">
                <div className="w-6 h-6 rounded bg-lime-400/20 text-lime-400 border border-lime-400/40 flex items-center justify-center shrink-0 font-bold text-xs">✓</div>
                <div>
                  <strong className="text-white font-bold uppercase text-xs tracking-wider block">Real-Time Schedule Visibility</strong> 
                  <span className="text-slate-400 text-xs">Interactive workout slots showing exact capacities and instant room assignments.</span>
                </div>
              </li>
              <li className="p-4 border-l-4 border-blue-500 bg-slate-800/80 rounded-r-lg flex items-start gap-3">
                <div className="w-6 h-6 rounded bg-blue-500/20 text-blue-400 border border-blue-500/40 flex items-center justify-center shrink-0 font-bold text-xs">✓</div>
                <div>
                  <strong className="text-white font-bold uppercase text-xs tracking-wider block">Seamless Role Navigation</strong> 
                  <span className="text-slate-400 text-xs">Dedicated views tailored specifically for Admins, Coaches, and Gym Members.</span>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Detailed Comparison Table / Feature Grid */}
        <div className={`mt-12 rounded-xl p-6 sm:p-8 border shadow-sm transition-colors ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 text-center sm:text-left flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-500" />
            <span>Core Problem vs. Digital Solution</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BUSINESS_PROBLEM_COMPARISON.map((item, index) => (
              <div 
                key={index} 
                className={`p-5 border-l-4 hover:border-lime-400 transition-colors border rounded-r-lg flex flex-col justify-between shadow-sm ${
                  isDark ? 'bg-slate-950/80 border-slate-800 border-l-slate-700' : 'bg-white border-slate-200 border-l-slate-200'
                }`}
              >
                <div>
                  <div className={`w-10 h-10 rounded flex items-center justify-center mb-4 ${
                    isDark ? 'bg-blue-950/60 border border-blue-800/40' : 'bg-blue-50 border border-blue-100'
                  }`}>
                    {getIcon(item.icon)}
                  </div>
                  <h4 className={`font-extrabold uppercase tracking-tight text-sm mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>{item.problemArea}</h4>
                  
                  <div className="space-y-2 text-xs">
                    <div className={`p-2.5 rounded border ${isDark ? 'bg-slate-900 text-slate-400 border-slate-800' : 'bg-slate-50 text-slate-600 border-slate-200'}`}>
                      <span className={`font-bold block uppercase tracking-wider text-[10px] mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Before:</span>
                      {item.beforeChaos}
                    </div>
                    <div className={`p-2.5 rounded border ${isDark ? 'bg-blue-950/50 text-blue-300 border-blue-800/40' : 'bg-blue-50 text-blue-800 border-blue-200'}`}>
                      <span className={`font-bold block uppercase tracking-wider text-[10px] mb-1 ${isDark ? 'text-blue-400' : 'text-blue-800'}`}>After Portal:</span>
                      {item.afterPortal}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Gym Highlights Banner */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
          <div className={`p-6 rounded-xl border shadow-sm ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="text-3xl font-black text-blue-500 uppercase tracking-tighter mb-1">24/7</div>
            <div className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>Gym Floor Access</div>
            <div className={`text-xs mt-1 font-medium ${isDark ? 'text-slate-400' : 'text-slate-400'}`}>Standard & VIP plans</div>
          </div>
          <div className={`p-6 rounded-xl border shadow-sm ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className={`text-3xl font-black uppercase tracking-tighter mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>100+</div>
            <div className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>Weekly Classes</div>
            <div className={`text-xs mt-1 font-medium ${isDark ? 'text-slate-400' : 'text-slate-400'}`}>HIIT, Yoga, Spin, Lift</div>
          </div>
          <div className={`p-6 rounded-xl border shadow-sm ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="text-3xl font-black text-blue-500 uppercase tracking-tighter mb-1">12</div>
            <div className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>Certified Coaches</div>
            <div className={`text-xs mt-1 font-medium ${isDark ? 'text-slate-400' : 'text-slate-400'}`}>Expert strength & rehab</div>
          </div>
          <div className={`p-6 rounded-xl border shadow-sm ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className={`text-3xl font-black uppercase tracking-tighter mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>Zero</div>
            <div className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>Paperwork Hassle</div>
            <div className={`text-xs mt-1 font-medium ${isDark ? 'text-slate-400' : 'text-slate-400'}`}>Instant online check-in</div>
          </div>
        </div>

      </div>
    </section>
  );
};
