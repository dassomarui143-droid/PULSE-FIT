/**
 * @license
 * Gym Management Portal - Day 2 Live Class
 * Trainer & Coach Highlights Section Component
 * 
 * Note for Students: Notice how we format individual trainer cards with clean avatars,
 * specialization tags, and social icons. Highlighting your staff builds trust with new members!
 */

import React from 'react';
import { Award, Star, Calendar, Instagram, Twitter, Linkedin, Sparkles, CheckCircle2 } from 'lucide-react';
import { TRAINERS_DATA } from '../data/mockData';
import { Trainer, ThemeMode } from '../types';

interface TrainerHighlightsProps {
  onSelectTrainer?: (trainer: Trainer) => void;
  theme?: ThemeMode;
}

export const TrainerHighlights: React.FC<TrainerHighlightsProps> = ({ onSelectTrainer, theme = 'light' }) => {
  const isDark = theme === 'dark';

  return (
    <section id="trainers" className={`py-20 border-b transition-colors duration-300 ${
      isDark ? 'bg-slate-950 text-slate-100 border-slate-800' : 'bg-slate-50 text-slate-900 border-slate-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded font-bold text-xs uppercase tracking-widest ${
            isDark ? 'bg-slate-900 border border-slate-800 text-lime-400' : 'bg-blue-50 border border-blue-100 text-blue-600'
          }`}>
            <Award className="w-3.5 h-3.5 text-blue-500" />
            <span>World-Class Coaching Team</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            Meet Your <span className="text-blue-500">Fitness Coaches</span>
          </h2>
          <p className={`text-base sm:text-lg max-w-2xl mx-auto font-normal ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}>
            Our certified trainers specialize in everything from Olympic powerlifting to mindful vinyasa flow. 
            Book 1-on-1 sessions directly through the portal.
          </p>
        </div>

        {/* 4-Trainer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TRAINERS_DATA.map((trainer) => (
            <div
              key={trainer.id}
              className={`rounded-xl border shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between overflow-hidden group ${
                isDark ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              {/* Photo Container */}
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-800">
                <img
                  src={trainer.photoUrl}
                  alt={trainer.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                
                {/* Experience Badge */}
                <div className="absolute top-3 right-3 bg-slate-900/90 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded border border-slate-700 uppercase tracking-wider shadow-sm">
                  {trainer.experience}
                </div>

                {/* Rating Badge */}
                <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-md text-slate-900 text-xs font-bold px-2.5 py-1 rounded shadow-md flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-blue-600 fill-current" />
                  <span>{trainer.rating.toFixed(1)}</span>
                </div>
              </div>

              {/* Text Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Specialization Tag */}
                  <div className="text-xs font-bold uppercase tracking-widest text-blue-500 mb-1">
                    {trainer.specialization}
                  </div>

                  {/* Name */}
                  <h3 className={`text-xl font-extrabold tracking-tight mb-2 transition-colors uppercase ${
                    isDark ? 'text-white group-hover:text-blue-400' : 'text-slate-900 group-hover:text-blue-600'
                  }`}>
                    {trainer.name}
                  </h3>

                  {/* Bio */}
                  <p className={`text-xs sm:text-sm leading-relaxed mb-6 line-clamp-3 font-normal ${
                    isDark ? 'text-slate-300' : 'text-slate-500'
                  }`}>
                    {trainer.bio}
                  </p>
                </div>

                <div>
                  {/* Availability Info */}
                  <div className={`pt-4 border-t flex items-center justify-between text-xs mb-4 ${
                    isDark ? 'border-slate-800 text-slate-300' : 'border-slate-100 text-slate-600'
                  }`}>
                    <span className="flex items-center gap-1.5 font-medium">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" /> {trainer.availability}
                    </span>
                    <span className={`font-bold px-2 py-0.5 rounded text-[11px] uppercase tracking-wider ${
                      isDark ? 'text-white bg-slate-800' : 'text-slate-900 bg-slate-100'
                    }`}>
                      {trainer.assignedMembersCount} Athletes
                    </span>
                  </div>

                  {/* Social links & book button */}
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-2 text-slate-400">
                      {trainer.socials.instagram && (
                        <a href={`https://instagram.com`} target="_blank" rel="noreferrer" className="hover:text-pink-600 transition-colors" aria-label="Instagram">
                          <Instagram className="w-4 h-4" />
                        </a>
                      )}
                      {trainer.socials.twitter && (
                        <a href={`https://twitter.com`} target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors" aria-label="Twitter">
                          <Twitter className="w-4 h-4" />
                        </a>
                      )}
                      {trainer.socials.linkedin && (
                        <a href={`https://linkedin.com`} target="_blank" rel="noreferrer" className="hover:text-blue-500 transition-colors" aria-label="LinkedIn">
                          <Linkedin className="w-4 h-4" />
                        </a>
                      )}
                    </div>

                    <button
                      onClick={() => {
                        if (onSelectTrainer) onSelectTrainer(trainer);
                        const reg = document.getElementById('register');
                        if (reg) reg.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 px-3.5 py-2 rounded-lg transition-colors flex items-center gap-1.5 uppercase tracking-wider shadow-sm"
                    >
                      <span>Request Coach</span>
                      <Sparkles className="w-3 h-3" />
                    </button>
                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>

        {/* Student Educational Tip */}
        <div className={`mt-16 border rounded-xl p-6 text-center max-w-2xl mx-auto shadow-sm transition-colors ${
          isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center justify-center gap-2 text-blue-500 font-bold text-sm mb-1 uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4" />
            <span>Why Consistent Spacing Matters</span>
          </div>
          <p className={`text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Notice how all trainer cards maintain equal height regardless of bio length using <code className={`px-1 py-0.5 rounded font-mono ${
              isDark ? 'bg-slate-800 text-blue-400' : 'bg-slate-100 text-slate-800'
            }`}>flex-col justify-between</code>. This keeps our grid visually balanced on desktop and tablet viewports!
          </p>
        </div>

      </div>
    </section>
  );
};
