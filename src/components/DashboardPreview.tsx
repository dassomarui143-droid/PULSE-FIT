/**
 * @license
 * Gym Management Portal - Day 2 Live Class
 * Dashboard Preview Section Component (Interactive Multi-Role Switcher)
 * 
 * Note for Students: This component demonstrates how frontend web applications render
 * completely different dashboards and permissions for Admin, Trainer, and Member roles!
 */

import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Award, 
  UserCheck, 
  Users, 
  Activity, 
  Dumbbell, 
  TrendingUp, 
  Calendar, 
  Award as AwardIcon, 
  Smile, 
  Flame, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  QrCode, 
  Plus, 
  Search, 
  Filter, 
  Check, 
  Sliders, 
  Sparkles,
  ArrowUpRight,
  RefreshCw,
  Trophy
} from 'lucide-react';
import { UserRole, Member, ThemeMode } from '../types';
import { 
  ADMIN_STATS, 
  TRAINER_STATS, 
  MEMBER_STATS, 
  SAMPLE_MEMBERS, 
  WORKOUT_SCHEDULE 
} from '../data/mockData';
import { collection, getDocs, query, limit } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';

interface DashboardPreviewProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  theme?: ThemeMode;
}

export const DashboardPreview: React.FC<DashboardPreviewProps> = ({
  currentRole,
  onRoleChange,
  theme = 'light',
}) => {
  const isDarkTheme = theme === 'dark';
  // Local state for interactive class demonstration
  const [membersList, setMembersList] = useState<Member[]>(SAMPLE_MEMBERS);

  // Fetch live registered members from Firebase Firestore on component mount
  useEffect(() => {
    const fetchFirebaseMembers = async () => {
      try {
        const membersCollectionRef = collection(db, 'members');
        const querySnapshot = await getDocs(membersCollectionRef);
        
        const firebaseMembers: Member[] = [];
        querySnapshot.forEach((doc) => {
          const data = doc.data();
          // Build a clean Member object compatible with our types & support spaces in keys
          const nameValue = data.name || data.fullName || 'Anonymous Member';
          const emailValue = data.email || 'no-email@example.com';
          const phoneValue = data.phone || data['phone number'] || 'No Phone';
          
          // Clean plan string to match: 'Basic' | 'Standard' | 'Premium'
          let rawPlan = data.plan || data['membership plan'] || 'Standard';
          let cleanedPlan: 'Basic' | 'Standard' | 'Premium' = 'Standard';
          if (rawPlan.includes('Basic')) cleanedPlan = 'Basic';
          else if (rawPlan.includes('Premium')) cleanedPlan = 'Premium';
          
          const statusValue = data.status || data['active status'] || 'Active';
          const joinDateValue = data.joinDate || data['join date'] || new Date().toISOString().split('T')[0];

          firebaseMembers.push({
            id: doc.id,
            name: nameValue,
            email: emailValue,
            phone: phoneValue,
            plan: cleanedPlan,
            status: statusValue === 'Active' || statusValue === 'Pending' || statusValue === 'Expired' ? statusValue : 'Active',
            joinDate: joinDateValue,
            assignedTrainer: data.assignedTrainer || 'Elena Rostova',
            attendanceStreak: Number(data.attendanceStreak) || 1,
            workoutFocus: data.workoutFocus || data.fitnessGoal || 'General Fitness',
            progressPercentage: Number(data.progressPercentage) || 20,
            nextSession: data.nextSession || 'Tomorrow at 9:00 AM'
          });
        });

        if (firebaseMembers.length > 0) {
          // Prepend Firebase members to the list and remove duplicates
          setMembersList((prev) => {
            const combined = [...firebaseMembers, ...SAMPLE_MEMBERS];
            const unique = combined.filter((m, index, self) => 
              self.findIndex((t) => t.id === m.id) === index
            );
            return unique;
          });
        }
      } catch (err) {
        console.error('Error fetching members from Firestore:', err);
        handleFirestoreError(err, OperationType.LIST, 'members');
      }
    };

    fetchFirebaseMembers();
  }, []);

  const [selectedMemberForEdit, setSelectedMemberForEdit] = useState<Member | null>(null);
  const [editProgressValue, setEditProgressValue] = useState<number>(80);
  const [memberStreak, setMemberStreak] = useState<number>(14);
  const [checkedInToday, setCheckedInToday] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Helper to show interactive toast feedback
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Admin Interactive Action: Simulate check-in or new member registration
  const handleAdminQuickAdd = () => {
    const newId = `mem-${100 + membersList.length + 1}`;
    const names = ['Jordan Taylor', 'Morgan Lee', 'Casey Smith', 'Taylor Swift Fit'];
    const randomName = names[Math.floor(Math.random() * names.length)];
    
    const newMember: Member = {
      id: newId,
      name: `${randomName} #${membersList.length + 1}`,
      email: `${randomName.toLowerCase().replace(/ /g, '.')}@example.com`,
      phone: '+1 (555) 111-2233',
      plan: 'Standard',
      status: 'Active',
      joinDate: new Date().toISOString().split('T')[0],
      assignedTrainer: 'Elena Rostova',
      attendanceStreak: 1,
      workoutFocus: 'Beginner Conditioning',
      progressPercentage: 20,
      nextSession: 'Tomorrow 9:00 AM'
    };

    setMembersList([newMember, ...membersList]);
    showToast(`🎉 New member "${newMember.name}" successfully registered in preview UI!`);
  };

  // Trainer Interactive Action: Open progress slider modal
  const openProgressModal = (member: Member) => {
    setSelectedMemberForEdit(member);
    setEditProgressValue(member.progressPercentage);
  };

  const handleSaveProgress = () => {
    if (!selectedMemberForEdit) return;
    
    setMembersList(prev => prev.map(m => {
      if (m.id === selectedMemberForEdit.id) {
        return { ...m, progressPercentage: editProgressValue };
      }
      return m;
    }));

    showToast(`✅ Updated ${selectedMemberForEdit.name}'s fitness progress to ${editProgressValue}%!`);
    setSelectedMemberForEdit(null);
  };

  // Member Interactive Action: Check-in button
  const handleMemberCheckIn = () => {
    if (checkedInToday) {
      showToast('ℹ️ You have already checked in today! Great discipline!');
      return;
    }
    setMemberStreak(prev => prev + 1);
    setCheckedInToday(true);
    showToast(`🔥 Check-in confirmed! Your streak increased to ${memberStreak + 1} Days!`);
  };

  // Filtered members for admin/trainer tables
  const filteredMembers = membersList.filter(m => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.plan.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderIcon = (name: string) => {
    switch (name) {
      case 'Users': return <Users className="w-5 h-5 text-blue-500" />;
      case 'Activity': return <Activity className="w-5 h-5 text-emerald-500" />;
      case 'Dumbbell': return <Dumbbell className="w-5 h-5 text-purple-500" />;
      case 'TrendingUp': return <TrendingUp className="w-5 h-5 text-lime-500" />;
      case 'Calendar': return <Calendar className="w-5 h-5 text-orange-500" />;
      case 'Award': return <AwardIcon className="w-5 h-5 text-yellow-500" />;
      case 'Smile': return <Smile className="w-5 h-5 text-pink-500" />;
      case 'Flame': return <Flame className="w-5 h-5 text-orange-500" />;
      case 'CheckCircle2': return <CheckCircle2 className="w-5 h-5 text-emerald-500" />;
      case 'Clock': return <Clock className="w-5 h-5 text-blue-500" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-emerald-500" />;
      default: return <Activity className="w-5 h-5 text-blue-500" />;
    }
  };

  return (
    <section id="dashboard" className={`py-16 border-b relative transition-colors duration-300 ${
      isDarkTheme ? 'bg-slate-950 text-slate-100 border-slate-800' : 'bg-slate-50 text-slate-900 border-slate-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading & Interactive Role Selector */}
        <div className={`flex flex-col lg:flex-row items-center justify-between gap-6 mb-12 p-6 sm:p-8 rounded-xl border shadow-sm transition-colors ${
          isDarkTheme ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div>
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded font-bold text-xs uppercase tracking-widest mb-3 ${
              isDarkTheme ? 'bg-slate-800 text-lime-400 border border-slate-700' : 'bg-slate-200 text-slate-700'
            }`}>
              <Sparkles className="w-3.5 h-3.5 text-blue-500" />
              <span>Interactive Day 2 Preview</span>
            </div>
            <h2 className={`text-3xl sm:text-4xl font-extrabold uppercase tracking-tighter ${
              isDarkTheme ? 'text-white' : 'text-slate-900'
            }`}>
              Live Role <span className="text-blue-500 italic">Dashboard Switcher</span>
            </h2>
            <p className={`text-sm sm:text-base mt-1 max-w-2xl font-normal ${
              isDarkTheme ? 'text-slate-300' : 'text-slate-500'
            }`}>
              Click any tab below to see how our portal customizes statistics, member tables, and quick actions for <strong className={isDarkTheme ? 'text-white font-bold' : 'text-slate-900 font-bold'}>Admins, Coaches, and Gym Members</strong>.
            </p>
          </div>

          {/* Big Role Switcher Tabs */}
          <div className={`p-1.5 rounded-lg border flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto shrink-0 ${
            isDarkTheme ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-200'
          }`}>
            <button
              onClick={() => onRoleChange('admin')}
              className={`flex items-center gap-2 px-5 py-3 rounded text-sm font-bold uppercase tracking-wider transition-all ${
                currentRole === 'admin'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>Admin Center</span>
            </button>

            <button
              onClick={() => onRoleChange('trainer')}
              className={`flex items-center gap-2 px-5 py-3 rounded text-sm font-bold uppercase tracking-wider transition-all ${
                currentRole === 'trainer'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Trainer Coach</span>
            </button>

            <button
              onClick={() => onRoleChange('member')}
              className={`flex items-center gap-2 px-5 py-3 rounded text-sm font-bold uppercase tracking-wider transition-all ${
                currentRole === 'member'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>Member Portal</span>
            </button>
          </div>
        </div>

        {/* Floating UI Toast Notification */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-blue-500/50 flex items-center gap-3 animate-bounce">
            <Sparkles className="w-5 h-5 text-emerald-400 shrink-0" />
            <span className="text-sm font-semibold">{toastMessage}</span>
            <button 
              onClick={() => setToastMessage(null)} 
              className="text-slate-400 hover:text-white text-xs ml-2 font-mono"
            >
              ✕
            </button>
          </div>
        )}

        {/* --- ROLE 1: ADMIN DASHBOARD VIEW --- */}
        {currentRole === 'admin' && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Admin Header Bar */}
            <div className="bg-slate-900 text-white p-6 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl border border-slate-800">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center justify-center">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold uppercase tracking-tight">Admin Operations Center</h3>
                  <p className="text-xs text-slate-400 font-medium">Monitoring real-time check-ins, revenues, and memberships</p>
                </div>
              </div>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={handleAdminQuickAdd}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>Simulate New Member Enroll</span>
                </button>
                <button
                  onClick={() => showToast('📊 Exporting Monthly Financial Report... (Static UI Demo)')}
                  className="px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs uppercase tracking-wider border border-slate-700 transition-all flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Refresh Stats</span>
                </button>
              </div>
            </div>

            {/* Admin Statistic Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {ADMIN_STATS.map((stat, idx) => {
                const isDark = isDarkTheme || idx === 0 || idx === 2;
                return (
                  <div key={idx} className={`p-6 rounded-xl transition-all ${isDark ? 'bg-slate-900 text-white shadow-xl' : 'bg-white text-slate-900 border border-slate-200 shadow-sm'}`}>
                    <div className="flex items-center justify-between mb-4">
                      <span className={`text-xs font-bold uppercase tracking-widest ${isDark ? 'text-blue-400' : 'text-slate-400'}`}>{stat.title}</span>
                      <div className={`p-2.5 rounded-lg ${isDark ? 'bg-blue-500/20 text-blue-400' : 'bg-slate-100 text-slate-700'}`}>{renderIcon(stat.iconName)}</div>
                    </div>
                    <div className="text-3xl font-black mb-1 tracking-tight">{stat.value}</div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className={`font-bold px-2 py-0.5 rounded text-xs ${isDark ? 'text-lime-400 bg-lime-400/10 border border-lime-400/20' : 'text-lime-700 bg-lime-50 border border-lime-200'}`}>
                        {stat.change}
                      </span>
                      <span className={`truncate ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{stat.description}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Admin Member Directory Preview Table */}
            <div className={`rounded-xl border shadow-sm overflow-hidden transition-colors ${
              isDarkTheme ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
            }`}>
              <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="text-lg font-extrabold uppercase tracking-tight text-slate-900">Recent Club Enrollments</h4>
                  <p className="text-xs text-slate-500 font-medium">Showing active and pending fitness members ({membersList.length} total)</p>
                </div>
                
                {/* Search box */}
                <div className="relative w-full sm:w-64">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search by name or plan..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50"
                  />
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-400 text-xs font-bold uppercase tracking-widest">
                      <th className="py-3.5 px-6">Member Name</th>
                      <th className="py-3.5 px-6">Plan Tier</th>
                      <th className="py-3.5 px-6">Assigned Coach</th>
                      <th className="py-3.5 px-6">Streak</th>
                      <th className="py-3.5 px-6">Status</th>
                      <th className="py-3.5 px-6 text-right">Quick Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {filteredMembers.map((m) => (
                      <tr key={m.id} className="hover:bg-slate-50 transition-colors">
                        <td className="py-4 px-6 font-bold text-slate-900">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded bg-blue-50 text-blue-600 font-bold flex items-center justify-center text-xs shrink-0 border border-blue-200">
                              {m.name.charAt(0)}
                            </div>
                            <div>
                              <div>{m.name}</div>
                              <div className="text-[11px] text-slate-400 font-normal">{m.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <span className={`px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider ${
                            m.plan === 'Premium' ? 'bg-slate-900 text-lime-400' :
                            m.plan === 'Standard' ? 'bg-blue-600 text-white' :
                            'bg-slate-200 text-slate-700'
                          }`}>
                            {m.plan}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-slate-600 text-xs font-medium">{m.assignedTrainer || 'Unassigned'}</td>
                        <td className="py-4 px-6">
                          <span className="inline-flex items-center gap-1 font-bold text-orange-500 text-xs">
                            <Flame className="w-3.5 h-3.5 fill-current" /> {m.attendanceStreak} d
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider ${
                            m.status === 'Active' ? 'bg-lime-400/20 text-slate-900 border border-lime-500/30 font-black' : 'bg-slate-200 text-slate-700 font-bold'
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${m.status === 'Active' ? 'bg-lime-500' : 'bg-slate-500'}`} />
                            {m.status}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <button
                            onClick={() => showToast(`✉️ Sent schedule reminder SMS to ${m.name}!`)}
                            className="text-xs font-bold uppercase tracking-wider text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded transition-colors"
                          >
                            Send Notice
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* --- ROLE 2: TRAINER COACH DASHBOARD VIEW --- */}
        {currentRole === 'trainer' && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Trainer Header Bar */}
            <div className="bg-slate-900 text-white p-6 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl border border-slate-800">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center justify-center">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold uppercase tracking-tight">Trainer Workout Hub</h3>
                  <p className="text-xs text-slate-400 font-medium">Logged in as Coach Marcus Vance • Today's schedule & member progress logs</p>
                </div>
              </div>
              <div className="text-xs bg-lime-400/20 border border-lime-400/40 text-lime-400 font-bold px-3 py-1.5 rounded uppercase tracking-wider">
                ⚡ 4 Sessions Scheduled Today
              </div>
            </div>

            {/* Trainer Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {TRAINER_STATS.map((stat, idx) => {
                const isDark = isDarkTheme || idx === 0 || idx === 2;
                return (
                  <div key={idx} className={`p-6 rounded-xl transition-all ${isDark ? 'bg-slate-900 text-white shadow-xl' : 'bg-white text-slate-900 border border-slate-200 shadow-sm'}`}>
                    <div className="flex items-center justify-between mb-4">
                      <span className={`text-xs font-bold uppercase tracking-widest ${isDark ? 'text-blue-400' : 'text-slate-400'}`}>{stat.title}</span>
                      <div className={`p-2.5 rounded-lg ${isDark ? 'bg-blue-500/20 text-blue-400' : 'bg-slate-100 text-slate-700'}`}>{renderIcon(stat.iconName)}</div>
                    </div>
                    <div className="text-3xl font-black mb-1 tracking-tight">{stat.value}</div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className={`font-bold px-2 py-0.5 rounded text-xs ${isDark ? 'text-lime-400 bg-lime-400/10 border border-lime-400/20' : 'text-lime-700 bg-lime-50 border border-lime-200'}`}>
                        {stat.change}
                      </span>
                      <span className={`truncate ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{stat.description}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Assigned Members Progress Tracker (Span 7) */}
              <div className={`lg:col-span-7 rounded-xl border shadow-sm p-6 transition-colors ${
                isDarkTheme ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
              }`}>
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
                  <div>
                    <h4 className="text-lg font-extrabold uppercase tracking-tight text-slate-900">My Assigned Athletes</h4>
                    <p className="text-xs text-slate-500 font-medium">Click "Log Workout" to update member training milestones</p>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-900 bg-lime-400 px-3 py-1 rounded">
                    {membersList.length} Active Athletes
                  </span>
                </div>

                <div className="space-y-4">
                  {membersList.map((m) => (
                    <div 
                      key={m.id} 
                      className="p-4 rounded-lg bg-slate-50 border border-slate-200 hover:border-blue-400 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3 w-full sm:w-auto">
                        <div className="w-10 h-10 rounded bg-blue-50 text-blue-600 font-bold flex items-center justify-center text-sm shrink-0 border border-blue-200">
                          {m.name.charAt(0)}
                        </div>
                        <div className="min-w-[140px]">
                          <div className="font-bold text-slate-900 text-sm flex items-center gap-2">
                            {m.name}
                            <span className="text-[10px] uppercase font-bold bg-slate-200 px-1.5 py-0.5 rounded text-slate-700">{m.plan}</span>
                          </div>
                          <div className="text-xs text-slate-500 font-medium">{m.workoutFocus}</div>
                        </div>
                      </div>

                      {/* Progress bar */}
                      <div className="w-full sm:w-48">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Goal Progress</span>
                          <span className="font-bold text-blue-600">{m.progressPercentage}%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                          <div 
                            className="h-full bg-blue-600 transition-all duration-500 rounded-full"
                            style={{ width: `${m.progressPercentage}%` }}
                          />
                        </div>
                      </div>

                      {/* Quick action button */}
                      <button
                        onClick={() => openProgressModal(m)}
                        className="w-full sm:w-auto px-3.5 py-2 rounded bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs uppercase tracking-wider border border-slate-300 transition-all shadow-sm flex items-center justify-center gap-1.5 shrink-0"
                      >
                        <Sliders className="w-3.5 h-3.5 text-blue-600" />
                        <span>Log Progress</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Today's Workout Timeline (Span 5) */}
              <div className={`lg:col-span-5 rounded-xl border shadow-sm p-6 flex flex-col justify-between transition-colors ${
                isDarkTheme ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
              }`}>
                <div>
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
                    <h4 className="text-lg font-extrabold uppercase tracking-tight text-slate-900 flex items-center gap-2">
                      <Clock className="w-5 h-5 text-blue-600" />
                      <span>Today's Class Schedule</span>
                    </h4>
                    <span className="text-xs bg-lime-400 px-2.5 py-1 rounded text-slate-900 font-black uppercase tracking-wider">Live</span>
                  </div>

                  <div className="space-y-3">
                    {WORKOUT_SCHEDULE.slice(0, 4).map((slot) => (
                      <div key={slot.id} className="p-3.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors flex items-center justify-between gap-3">
                        <div>
                          <div className="text-xs font-bold text-blue-600 uppercase tracking-wider">{slot.time}</div>
                          <div className="font-bold text-slate-900 text-sm mt-0.5">{slot.activity}</div>
                          <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-2 font-medium">
                            <span>📍 {slot.room}</span>
                            <span>• Coach: {slot.trainerName}</span>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="px-2 py-1 rounded bg-slate-100 text-slate-800 text-xs font-bold uppercase tracking-wider border border-slate-200">
                            {slot.capacity}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200 text-center">
                  <button 
                    onClick={() => showToast('📅 Opening full weekly trainer calendar... (Demo UI)')}
                    className="w-full py-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-sm"
                  >
                    View All 18 Weekly Class Slots
                  </button>
                </div>
              </div>

            </div>

            {/* Modal for Editing Progress */}
            {selectedMemberForEdit && (
              <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-200 animate-fadeIn">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-heading text-lg font-bold text-slate-900">
                      Update Training Progress
                    </h4>
                    <button onClick={() => setSelectedMemberForEdit(null)} className="text-slate-400 hover:text-slate-600">
                      ✕
                    </button>
                  </div>

                  <p className="text-xs text-slate-500 mb-6">
                    Adjust goal completion percentage for <strong className="text-slate-800">{selectedMemberForEdit.name}</strong> ({selectedMemberForEdit.workoutFocus}).
                  </p>

                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between text-sm font-bold text-slate-800 mb-2 font-mono">
                        <span>Milestone Progress:</span>
                        <span className="text-emerald-600">{editProgressValue}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={editProgressValue}
                        onChange={(e) => setEditProgressValue(Number(e.target.value))}
                        className="w-full accent-emerald-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      {[50, 75, 100].map(val => (
                        <button
                          key={val}
                          onClick={() => setEditProgressValue(val)}
                          className="py-1.5 rounded-lg border border-slate-200 text-xs font-semibold hover:bg-slate-50"
                        >
                          Quick {val}%
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3 mt-8">
                    <button
                      onClick={() => setSelectedMemberForEdit(null)}
                      className="w-1/2 py-3 rounded-xl border border-slate-200 text-slate-600 font-semibold text-xs hover:bg-slate-50"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveProgress}
                      className="w-1/2 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md shadow-emerald-500/20"
                    >
                      Save Progress Log
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>
        )}

        {/* --- ROLE 3: MEMBER DASHBOARD VIEW --- */}
        {currentRole === 'member' && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Member Header Bar */}
            <div className="bg-slate-900 text-white p-6 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl border border-slate-800">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center justify-center font-bold">
                  <UserCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold uppercase tracking-tight">Member Fitness Lounge</h3>
                  <p className="text-xs text-slate-400 font-medium">Welcome back, Alex Rivera! • Standard Pro Membership</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleMemberCheckIn}
                  className={`px-5 py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg transition-all ${
                    checkedInToday 
                      ? 'bg-slate-800 text-slate-400 cursor-default border border-slate-700' 
                      : 'bg-blue-600 hover:bg-blue-500 text-white shadow-md'
                  }`}
                >
                  <Flame className="w-4 h-4 fill-current text-lime-400" />
                  <span>{checkedInToday ? 'Checked In Today ✓' : 'Instant Digital Check-In'}</span>
                </button>
              </div>
            </div>

            {/* Member Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {MEMBER_STATS.map((stat, idx) => {
                const isDark = isDarkTheme || idx === 0 || idx === 2;
                return (
                  <div 
                    key={idx} 
                    className={`p-6 rounded-xl transition-all ${isDark ? 'bg-slate-900 text-white shadow-xl' : 'bg-white text-slate-900 border border-slate-200 shadow-sm'}`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className={`text-xs font-bold uppercase tracking-widest ${isDark ? 'text-blue-400' : 'text-slate-400'}`}>{stat.title}</span>
                      <div className={`p-2.5 rounded-lg ${isDark ? 'bg-blue-500/20 text-blue-400' : 'bg-slate-100 text-slate-700'}`}>
                        {renderIcon(stat.iconName)}
                      </div>
                    </div>
                    <div className="text-3xl font-black mb-1 tracking-tight">
                      {idx === 0 ? `${memberStreak} Days 🔥` : stat.value}
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className={`font-bold px-2 py-0.5 rounded text-xs ${isDark ? 'text-lime-400 bg-lime-400/10 border border-lime-400/20' : 'text-lime-700 bg-lime-50 border border-lime-200'}`}>
                        {stat.change}
                      </span>
                      <span className={`truncate ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{stat.description}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Digital Membership Card & Personal Schedule Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Digital Membership Card Preview (Span 5) */}
              <div className="lg:col-span-5 bg-slate-900 text-white rounded-xl p-8 border border-slate-800 shadow-xl relative overflow-hidden flex flex-col justify-between">
                
                {/* Decorative glow */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded bg-blue-600 text-white flex items-center justify-center font-bold">
                        <Dumbbell className="w-4 h-4 transform -rotate-45" />
                      </div>
                      <span className="font-extrabold text-lg tracking-tighter uppercase">PULSE<span className="text-blue-500">FIT</span></span>
                    </div>
                    <span className="px-3 py-1 rounded bg-lime-400/20 border border-lime-400/40 text-lime-400 text-xs font-bold uppercase tracking-wider">
                      ● ACTIVE PASS
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Member Name</div>
                      <div className="text-2xl font-black text-white uppercase tracking-tight">Alex Rivera</div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-800">
                      <div>
                        <div className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Plan Tier</div>
                        <div className="text-sm font-bold text-blue-400">Standard Pro ($69/m)</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Member ID</div>
                        <div className="text-sm font-bold text-slate-300 font-mono">#PF-2026-9041</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Simulated QR Code for scanner */}
                <div className="mt-8 pt-6 border-t border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 bg-white p-1.5 rounded-lg flex items-center justify-center text-slate-900 shadow-inner">
                      <QrCode className="w-10 h-10" />
                    </div>
                    <div className="text-xs">
                      <div className="font-bold text-white uppercase tracking-wider text-[11px]">Digital Turnstile QR</div>
                      <div className="text-slate-400 text-[11px]">Hold near scanner at club desk</div>
                    </div>
                  </div>
                  <button
                    onClick={() => showToast('📱 Downloaded digital pass to Apple/Google Wallet! (Demo)')}
                    className="text-xs bg-blue-600 hover:bg-blue-500 px-3 py-2 rounded-lg font-bold uppercase tracking-wider transition-all"
                  >
                    Save Pass
                  </button>
                </div>

              </div>

              {/* Personal Workout Schedule (Span 7) */}
              <div className={`lg:col-span-7 rounded-xl border shadow-sm p-8 flex flex-col justify-between transition-colors ${
                isDarkTheme ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
              }`}>
                <div>
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
                    <div>
                      <h4 className="text-lg font-extrabold uppercase tracking-tight text-slate-900">My Booked Workouts</h4>
                      <p className="text-xs text-slate-500 font-medium">You have 3 upcoming classes this week</p>
                    </div>
                    <button 
                      onClick={() => showToast('⚡ Opening class reservation drawer... (UI Demo)')}
                      className="px-3.5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500 text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1 shadow-sm"
                    >
                      <Plus className="w-3.5 h-3.5" /> Book Class
                    </button>
                  </div>

                  <div className="space-y-3.5">
                    {WORKOUT_SCHEDULE.slice(1, 4).map((slot, i) => (
                      <div key={slot.id} className="p-4 rounded-lg bg-slate-50 border border-slate-200 hover:border-blue-400 transition-all flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <div className={`w-10 h-10 rounded flex items-center justify-center font-bold text-xs shrink-0 uppercase border ${
                            i === 0 ? 'bg-orange-50 text-orange-700 border-orange-200' :
                            i === 1 ? 'bg-blue-50 text-blue-700 border-blue-200' :
                            'bg-purple-50 text-purple-700 border-purple-200'
                          }`}>
                            {slot.category}
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 text-sm">{slot.activity}</div>
                            <div className="text-xs text-slate-500 flex items-center gap-2 mt-0.5 font-medium">
                              <span>⏰ {slot.time}</span>
                              <span>• Coach: {slot.trainerName}</span>
                            </div>
                          </div>
                        </div>
                        <div className="shrink-0">
                          <span className="px-2.5 py-1 rounded bg-lime-400/20 text-slate-900 border border-lime-500/30 text-xs font-bold uppercase tracking-wider">
                            Reserved ✓
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 p-4 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-blue-600 text-white flex items-center justify-center">
                      <Trophy className="w-4 h-4" />
                    </div>
                    <div className="text-xs">
                      <span className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">Personal Trainer Goal:</span>
                      <span className="text-slate-600 ml-1 font-medium">Complete 4 sessions this week for bonus gym rewards!</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-blue-600 font-mono">3 / 4 Done</span>
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
};
