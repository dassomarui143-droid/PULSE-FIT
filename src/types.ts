/**
 * @license
 * Gym Management Portal - Day 2 Live Class
 * TypeScript Interfaces & Types for UI Components
 * 
 * Note for Students: In Day 2, we define clean data structures to power our UI.
 * In later phases (Day 3+), these types will map directly to our backend API & database schemas!
 */

export type UserRole = 'admin' | 'trainer' | 'member';
export type ThemeMode = 'light' | 'dark';

export interface Plan {
  id: string;
  name: string;
  price: number;
  billingPeriod: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  colorAccent: string;
  badgeText?: string;
}

export interface Trainer {
  id: string;
  name: string;
  photoUrl: string;
  specialization: string;
  experience: string;
  bio: string;
  rating: number;
  assignedMembersCount: number;
  availability: string;
  socials: {
    instagram?: string;
    linkedin?: string;
    twitter?: string;
  };
}

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  plan: 'Basic' | 'Standard' | 'Premium';
  status: 'Active' | 'Pending' | 'Expired';
  joinDate: string;
  assignedTrainer?: string;
  attendanceStreak: number;
  workoutFocus: string;
  progressPercentage: number;
  nextSession?: string;
}

export interface WorkoutSlot {
  id: string;
  time: string;
  activity: string;
  trainerName: string;
  room: string;
  capacity: string;
  category: 'Strength' | 'Cardio' | 'HIIT' | 'Yoga';
}

export interface StatCardData {
  title: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  iconName: string;
  description: string;
}

export interface RegistrationFormData {
  fullName: string;
  email: string;
  phone: string;
  age: string;
  gender: 'Male' | 'Female' | 'Other' | 'Prefer not to say';
  selectedPlanId: 'basic' | 'standard' | 'premium';
  preferredTime: 'Morning (6am - 11am)' | 'Afternoon (11am - 4pm)' | 'Evening (4pm - 10pm)';
  fitnessGoal: string;
}
