/**
 * @license
 * Gym Management Portal - Day 2 Live Class
 * Static / Sample Data Store
 * 
 * Note for Students: In Day 2 UI Development, we use static mock data so we can build
 * and test realistic dashboards without needing a running database or server.
 */

import { Plan, Trainer, Member, WorkoutSlot, StatCardData } from '../types';

export const MEMBERSHIP_PLANS: Plan[] = [
  {
    id: 'basic',
    name: 'Basic Access',
    price: 39,
    billingPeriod: '/ month',
    description: 'Perfect for beginners looking for reliable gym floor & cardio equipment access.',
    features: [
      'Full Gym Floor & Cardio Access',
      'Locker Room & Showers Access',
      'Free WiFi in Gym Lounge',
      '1 Complimentary Fitness Assessment',
      'Access During Standard Hours (6am - 10pm)'
    ],
    isPopular: false,
    colorAccent: 'border-slate-200 hover:border-blue-500',
    badgeText: 'Starter'
  },
  {
    id: 'standard',
    name: 'Standard Pro',
    price: 69,
    billingPeriod: '/ month',
    description: 'Our most popular choice! Includes group fitness classes and extended gym hours.',
    features: [
      'Everything in Basic Access',
      'Unlimited Group Classes (HIIT, Yoga, Spin)',
      '24/7 Extended Gym Floor Access',
      '2 Monthly Personal Trainer Consultations',
      'Free Guest Pass (2 visits / month)',
      'Access to Mobile Workout Schedule'
    ],
    isPopular: true,
    colorAccent: 'border-blue-500 ring-2 ring-blue-500 ring-opacity-50 shadow-xl',
    badgeText: 'Most Popular 🔥'
  },
  {
    id: 'premium',
    name: 'Elite VIP',
    price: 119,
    billingPeriod: '/ month',
    description: 'The ultimate fitness transformation package with dedicated coaching & VIP recovery.',
    features: [
      'Everything in Standard Pro',
      'Weekly 1-on-1 Personal Training Session',
      'VIP Recovery Zone (Sauna, Ice Baths, Massage)',
      'Customized Nutrition & Macro Roadmap',
      'Unlimited Guest Passes',
      'Dedicated Locker & Towel Service',
      'Priority Booking for Peak Workouts'
    ],
    isPopular: false,
    colorAccent: 'border-emerald-500 hover:border-emerald-400 bg-gradient-to-b from-slate-900 to-slate-800 text-white',
    badgeText: 'Ultimate VIP ⭐'
  }
];

export const TRAINERS_DATA: Trainer[] = [
  {
    id: 't-1',
    name: 'Marcus "The Titan" Vance',
    photoUrl: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=600&q=80',
    specialization: 'Strength & Olympic Weightlifting',
    experience: '8+ Years Exp.',
    bio: 'Former competitive powerlifter dedicated to helping members build functional strength, proper form, and unbreakable discipline.',
    rating: 4.9,
    assignedMembersCount: 18,
    availability: 'Mon - Fri (6am - 2pm)',
    socials: { instagram: '@marcus_lifts', linkedin: 'marcusvance' }
  },
  {
    id: 't-2',
    name: 'Elena Rostova',
    photoUrl: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=600&q=80',
    specialization: 'HIIT & Metabolic Conditioning',
    experience: '6+ Years Exp.',
    bio: 'Specializes in high-energy fat burn and cardiovascular endurance. Elena’s classes are high tempo, supportive, and electrifying!',
    rating: 5.0,
    assignedMembersCount: 24,
    availability: 'Tue - Sat (8am - 4pm)',
    socials: { instagram: '@elena_fitpulse', twitter: '@elenarostova' }
  },
  {
    id: 't-3',
    name: 'David K. Sterling',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    specialization: 'Functional Mobility & Rehab',
    experience: '10+ Years Exp.',
    bio: 'Certified kinesiologist focusing on joint health, posture correction, and pain-free athletic performance for all age groups.',
    rating: 4.8,
    assignedMembersCount: 15,
    availability: 'Mon, Wed, Fri, Sun',
    socials: { linkedin: 'davidsterlingpt' }
  },
  {
    id: 't-4',
    name: 'Sophia "Zen" Martinez',
    photoUrl: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&q=80',
    specialization: 'Power Vinyasa Yoga & Core',
    experience: '5+ Years Exp.',
    bio: 'Combines dynamic core strength with mindful breathwork. Perfect for athletes needing flexibility and stress recovery after heavy lifting.',
    rating: 4.9,
    assignedMembersCount: 22,
    availability: 'Wed - Sun (10am - 6pm)',
    socials: { instagram: '@sophia_flowyoga' }
  }
];

export const ADMIN_STATS: StatCardData[] = [
  {
    title: 'Total Active Members',
    value: '428',
    change: '+14% this month',
    isPositive: true,
    iconName: 'Users',
    description: 'Enrolled across Basic, Standard & VIP tiers'
  },
  {
    title: 'Daily Check-ins',
    value: '184',
    change: '+8% vs yesterday',
    isPositive: true,
    iconName: 'Activity',
    description: 'Peak traffic between 5:30 PM and 8:00 PM'
  },
  {
    title: 'Active Trainers',
    value: '12',
    change: '100% on schedule',
    isPositive: true,
    iconName: 'Dumbbell',
    description: 'Managing 86 weekly personal training sessions'
  },
  {
    title: 'Monthly Recurring Rev.',
    value: '$31,450',
    change: '+18.5% YoY growth',
    isPositive: true,
    iconName: 'TrendingUp',
    description: 'Zero manual spreadsheet billing errors!'
  }
];

export const TRAINER_STATS: StatCardData[] = [
  {
    title: 'My Assigned Members',
    value: '18',
    change: '3 new this week',
    isPositive: true,
    iconName: 'Users',
    description: 'Requiring weekly progress review'
  },
  {
    title: "Today's Sessions",
    value: '6 Slots',
    change: '2 Group, 4 1-on-1',
    isPositive: true,
    iconName: 'Calendar',
    description: 'Next session starts in 45 mins'
  },
  {
    title: 'Avg Member Progress',
    value: '78%',
    change: '+6% goal completion',
    isPositive: true,
    iconName: 'Award',
    description: 'Based on weekly check-in logs'
  },
  {
    title: 'Member Feedback',
    value: '4.9 ★',
    change: '98% satisfaction',
    isPositive: true,
    iconName: 'Smile',
    description: 'From 45 recent session reviews'
  }
];

export const MEMBER_STATS: StatCardData[] = [
  {
    title: 'My Current Streak',
    value: '14 Days 🔥',
    change: 'Personal Best: 18 days',
    isPositive: true,
    iconName: 'Flame',
    description: 'Keep going! 4 days to beat your record.'
  },
  {
    title: 'Workouts Completed',
    value: '28',
    change: '+6 this month',
    isPositive: true,
    iconName: 'CheckCircle2',
    description: '8 Strength, 12 HIIT, 8 Yoga'
  },
  {
    title: 'Next Reserved Slot',
    value: 'Today, 6:00 PM',
    change: 'HIIT Burn with Elena',
    isPositive: true,
    iconName: 'Clock',
    description: 'Studio B • 45 mins duration'
  },
  {
    title: 'Membership Status',
    value: 'Standard Pro',
    change: 'Active • Renews Aug 1st',
    isPositive: true,
    iconName: 'ShieldCheck',
    description: 'Includes unlimited group classes'
  }
];

export const SAMPLE_MEMBERS: Member[] = [
  {
    id: 'mem-101',
    name: 'Alex Rivera',
    email: 'alex.rivera@example.com',
    phone: '+1 (555) 234-5678',
    plan: 'Standard',
    status: 'Active',
    joinDate: '2026-05-12',
    assignedTrainer: 'Marcus Vance',
    attendanceStreak: 14,
    workoutFocus: 'Hypertrophy & Bench Press',
    progressPercentage: 85,
    nextSession: 'Today at 5:00 PM'
  },
  {
    id: 'mem-102',
    name: 'Sarah Jenkins',
    email: 'sarah.j@example.com',
    phone: '+1 (555) 876-5432',
    plan: 'Premium',
    status: 'Active',
    joinDate: '2026-04-01',
    assignedTrainer: 'Elena Rostova',
    attendanceStreak: 9,
    workoutFocus: 'Marathon Cardio Prep & HIIT',
    progressPercentage: 92,
    nextSession: 'Tomorrow at 7:30 AM'
  },
  {
    id: 'mem-103',
    name: 'Liam Chen',
    email: 'liam.chen@example.com',
    phone: '+1 (555) 345-6789',
    plan: 'Basic',
    status: 'Active',
    joinDate: '2026-06-15',
    assignedTrainer: 'David Sterling',
    attendanceStreak: 5,
    workoutFocus: 'Posture Correction & Core',
    progressPercentage: 60,
    nextSession: 'Wed at 6:00 PM'
  },
  {
    id: 'mem-104',
    name: 'Chloe Bennett',
    email: 'chloe.b@example.com',
    phone: '+1 (555) 901-2345',
    plan: 'Standard',
    status: 'Pending',
    joinDate: '2026-07-02',
    assignedTrainer: 'Sophia Martinez',
    attendanceStreak: 2,
    workoutFocus: 'Flexibility & Vinyasa Flow',
    progressPercentage: 40,
    nextSession: 'Thursday at 10:00 AM'
  },
  {
    id: 'mem-105',
    name: 'Jameson Thorne',
    email: 'j.thorne@example.com',
    phone: '+1 (555) 456-7890',
    plan: 'Premium',
    status: 'Active',
    joinDate: '2026-03-20',
    assignedTrainer: 'Marcus Vance',
    attendanceStreak: 21,
    workoutFocus: 'Deadlift & Squat PRs',
    progressPercentage: 96,
    nextSession: 'Friday at 6:30 AM'
  }
];

export const WORKOUT_SCHEDULE: WorkoutSlot[] = [
  {
    id: 'w-1',
    time: '06:30 AM - 07:15 AM',
    activity: 'Sunrise Powerlifting & Form',
    trainerName: 'Marcus Vance',
    room: 'Weight Floor A',
    capacity: '12 / 15 Filled',
    category: 'Strength'
  },
  {
    id: 'w-2',
    time: '08:00 AM - 08:45 AM',
    activity: 'Metabolic Fat Burner HIIT',
    trainerName: 'Elena Rostova',
    room: 'Studio B',
    capacity: '18 / 20 Filled',
    category: 'HIIT'
  },
  {
    id: 'w-3',
    time: '12:00 PM - 12:45 PM',
    activity: 'Lunchtime Core & Mobility',
    trainerName: 'David Sterling',
    room: 'Rehab Lounge',
    capacity: '10 / 12 Filled',
    category: 'Yoga'
  },
  {
    id: 'w-4',
    time: '05:30 PM - 06:15 PM',
    activity: 'High-Octane Cardio Spin',
    trainerName: 'Elena Rostova',
    room: 'Spin Arena',
    capacity: '24 / 25 Peak!',
    category: 'Cardio'
  },
  {
    id: 'w-5',
    time: '06:30 PM - 07:30 PM',
    activity: 'Vinyasa Yoga De-Stress Flow',
    trainerName: 'Sophia Martinez',
    room: 'Zen Studio C',
    capacity: '15 / 20 Filled',
    category: 'Yoga'
  }
];

export const BUSINESS_PROBLEM_COMPARISON = [
  {
    problemArea: 'Member Communications',
    beforeChaos: 'Scattered across messy WhatsApp groups & personal phone calls.',
    afterPortal: 'Centralized dashboard announcements & automated schedule updates.',
    icon: 'MessageSquare'
  },
  {
    problemArea: 'Attendance & Records',
    beforeChaos: 'Manual paper sign-ins and error-prone Excel spreadsheet tracking.',
    afterPortal: 'Instant digital check-ins, streak tracking & structured member tables.',
    icon: 'FileSpreadsheet'
  },
  {
    problemArea: 'Schedule Management',
    beforeChaos: 'Constant double-bookings, missed trainer slots & confused members.',
    afterPortal: 'Real-time workout slot visibility, trainer calendars & clear capacity.',
    icon: 'Calendar'
  },
  {
    problemArea: 'Business Scalability',
    beforeChaos: 'Admin burnout managing 50+ members manually; growth caused chaos.',
    afterPortal: 'Effortlessly scales to 500+ members with organized role dashboards!',
    icon: 'TrendingUp'
  }
];
