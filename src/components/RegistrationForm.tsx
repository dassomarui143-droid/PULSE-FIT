/**
 * @license
 * Gym Management Portal - Day 2 Live Class
 * Member Enrollment & Registration Form Component
 * 
 * Note for Students: In Day 2 UI Development, we handle form submission purely in React state!
 * When the user submits, we validate the fields and display an instant success celebration card.
 * In future phases, this form will send a POST request to our Node/Express backend!
 */

import React, { useState } from 'react';
import { 
  UserPlus, 
  CheckCircle2, 
  Sparkles, 
  RotateCcw, 
  Send, 
  ShieldCheck, 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  Clock, 
  Award 
} from 'lucide-react';
import { RegistrationFormData, ThemeMode } from '../types';
import { MEMBERSHIP_PLANS } from '../data/mockData';
import { collection, addDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';

interface RegistrationFormProps {
  selectedPlanIdFromProps?: 'basic' | 'standard' | 'premium';
  theme?: ThemeMode;
}

export const RegistrationForm: React.FC<RegistrationFormProps> = ({
  selectedPlanIdFromProps = 'standard',
  theme = 'light',
}) => {
  const initialFormState: RegistrationFormData = {
    fullName: '',
    email: '',
    phone: '',
    age: '',
    gender: 'Prefer not to say',
    selectedPlanId: (selectedPlanIdFromProps || 'standard') as 'basic' | 'standard' | 'premium',
    preferredTime: 'Morning (6am - 11am)',
    fitnessGoal: 'Build Functional Strength & Fat Loss'
  };

  const [formData, setFormData] = useState<RegistrationFormData>(initialFormState);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // When props change (e.g. user clicked "Select Plan" in membership card), sync dropdown
  React.useEffect(() => {
    if (selectedPlanIdFromProps) {
      setFormData(prev => ({ ...prev, selectedPlanId: selectedPlanIdFromProps }));
    }
  }, [selectedPlanIdFromProps]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value as any }));
    // Clear error on type
    if (formErrors[name]) {
      setFormErrors(prev => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    if (!formData.fullName.trim()) errors.fullName = 'Full name is required';
    if (!formData.email.trim() || !formData.email.includes('@')) errors.email = 'Please enter a valid email address';
    if (!formData.phone.trim()) errors.phone = 'Phone contact is required for booking alerts';
    if (!formData.age || Number(formData.age) < 14) errors.age = 'Age must be at least 14+ years';
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSaving(true);
    setSubmitError(null);

    try {
      const today = new Date().toISOString().split('T')[0];
      const planName = currentPlanObj.name;

      // Prepare the beginner-friendly document structured for general database & specific prompt requirements
      const newMemberDoc = {
        // Core requested fields:
        name: formData.fullName.trim(),
        'phone number': formData.phone.trim(),
        'membership plan': planName,
        'join date': today,
        'active status': 'Active',

        // Standard fields for the Admin Directory table (Member type compatibility):
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        plan: planName.includes('Basic') ? 'Basic' : planName.includes('Premium') ? 'Premium' : 'Standard',
        status: 'Active',
        joinDate: today,
        age: Number(formData.age),
        gender: formData.gender,
        preferredTime: formData.preferredTime,
        fitnessGoal: formData.fitnessGoal.trim() || 'General Fitness',
        attendanceStreak: 1,
        progressPercentage: 20,
        workoutFocus: formData.fitnessGoal.trim() || 'Beginner Conditioning',
        assignedTrainer: 'Elena Rostova',
        nextSession: 'Tomorrow at 9:00 AM'
      };

      // Save our member data document into Firebase Firestore under 'members' collection
      const membersRef = collection(db, 'members');
      await addDoc(membersRef, newMemberDoc);

      setIsSubmitted(true);
      
      // Scroll to top of the form so the user sees the confirmation box nicely
      const formSection = document.getElementById('register');
      if (formSection) formSection.scrollIntoView({ behavior: 'smooth' });

    } catch (err: any) {
      console.error('Error saving member to Firebase:', err);
      setSubmitError(err?.message || 'We could not connect to Firebase. Please check your internet connection or credentials and try again.');
      handleFirestoreError(err, OperationType.CREATE, 'members');
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    setFormData(initialFormState);
    setFormErrors({});
    setIsSubmitted(false);
    setSubmitError(null);
  };

  const currentPlanObj = MEMBERSHIP_PLANS.find(p => p.id === formData.selectedPlanId) || MEMBERSHIP_PLANS[1];

  return (
    <section id="register" className={`py-16 text-white relative border-b border-slate-800 transition-colors duration-300 ${
      theme === 'dark' ? 'bg-slate-950' : 'bg-slate-900'
    }`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 border border-slate-700 text-lime-400 font-bold text-xs uppercase tracking-widest">
            <UserPlus className="w-3.5 h-3.5 text-blue-500" />
            <span>Fast Digital Enrollment</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tighter text-white">
            Start Your <span className="text-blue-500 italic">Club Membership</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-medium">
            Complete this beginner-friendly registration form. Your data is processed instantly in our frontend preview engine!
          </p>
        </div>

        {/* SUCCESS STATE CELEBRATION CARD */}
        {isSubmitted ? (
          <div className="bg-slate-800 rounded-xl p-8 sm:p-12 border border-slate-700 shadow-2xl text-center space-y-6 animate-fadeIn">
            <div className="w-20 h-20 bg-lime-400 text-slate-950 rounded-full flex items-center justify-center mx-auto shadow-lg animate-bounce">
              <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
            </div>

            <div className="space-y-2">
              <span className="px-3 py-1 rounded bg-lime-400/20 text-lime-400 font-bold text-xs uppercase tracking-widest">
                🎉 UI Registration Successful
              </span>
              <h3 className="text-3xl font-black text-white uppercase tracking-tight">
                Welcome to PulseFit, {formData.fullName}!
              </h3>
              <p className="text-slate-300 text-base max-w-lg mx-auto font-normal">
                We have registered your profile for the <strong className="text-lime-400 font-bold">{currentPlanObj.name}</strong> (${currentPlanObj.price}/m). Your preferred workout time is set for <strong className="text-blue-400 font-bold">{formData.preferredTime.split(' ')[0]}</strong>.
              </p>
            </div>

            {/* Preview Summary Box */}
            <div className="bg-slate-900 p-6 rounded-xl border border-slate-700 max-w-md mx-auto text-left space-y-3 text-xs sm:text-sm">
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400 font-medium uppercase text-xs">Registered Email:</span>
                <span className="font-bold text-white">{formData.email}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400 font-medium uppercase text-xs">Contact Number:</span>
                <span className="font-bold text-white">{formData.phone}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400 font-medium uppercase text-xs">Age & Gender:</span>
                <span className="font-bold text-white">{formData.age} yrs • {formData.gender}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-medium uppercase text-xs">Primary Fitness Goal:</span>
                <span className="font-bold text-lime-400 truncate max-w-[180px]">{formData.fitnessGoal}</span>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => {
                  const dashboard = document.getElementById('dashboard');
                  if (dashboard) dashboard.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm uppercase tracking-wider shadow-lg transition-all"
              >
                Go To Member Dashboard Preview
              </button>
              
              <button
                onClick={handleReset}
                className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-slate-900 hover:bg-slate-950 text-slate-300 hover:text-white font-bold text-sm uppercase tracking-wider border border-slate-700 transition-all flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Register Another Student</span>
              </button>
            </div>

            <div className="text-[11px] text-slate-400 font-medium">
              💡 <strong className="text-slate-300 font-bold">Day 3 Firebase Note:</strong> This member was saved to our live Cloud Firestore database under the collection name <code className="bg-slate-900 px-1 py-0.5 rounded text-blue-400">members</code>. Refreshing the browser will preserve their data!
            </div>
          </div>
        ) : (
          /* FORM ENTRY STATE */
          <form onSubmit={handleSubmit} className="bg-slate-800 rounded-xl p-6 sm:p-10 border border-slate-700 shadow-2xl space-y-8">
            
            <div className="border-b border-slate-700 pb-4 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-extrabold uppercase tracking-tight text-white">New Member Enrollment</h3>
                <p className="text-xs text-slate-400 font-medium">Please fill out all contact and membership preferences below</p>
              </div>
              <span className="text-xs bg-lime-400/20 text-lime-400 border border-lime-400/40 px-3 py-1 rounded font-bold uppercase tracking-wider hidden sm:inline-block">
                Selected: {currentPlanObj.name} (${currentPlanObj.price})
              </span>
            </div>

            {submitError && (
              <div className="p-4 bg-red-950/40 border border-red-500/50 rounded-lg text-red-200 text-xs sm:text-sm flex items-start gap-2.5 animate-fadeIn">
                <span className="text-red-400 font-extrabold text-sm uppercase select-none shrink-0">⚠️ Error:</span>
                <p className="font-medium leading-relaxed">{submitError}</p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Full Name */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-blue-500" /> Full Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  placeholder="e.g. Alex Rivera"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={`w-full px-4 py-3.5 rounded-lg bg-slate-900 border text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-all ${
                    formErrors.fullName ? 'border-red-500 bg-red-950/10' : 'border-slate-700'
                  }`}
                />
                {formErrors.fullName && <p className="text-xs text-red-400 font-medium mt-1">{formErrors.fullName}</p>}
              </div>

              {/* Email Address */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-blue-500" /> Email Address <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="alex.rivera@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3.5 rounded-lg bg-slate-900 border text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-all ${
                    formErrors.email ? 'border-red-500 bg-red-950/10' : 'border-slate-700'
                  }`}
                />
                {formErrors.email && <p className="text-xs text-red-400 font-medium mt-1">{formErrors.email}</p>}
              </div>

              {/* Phone Number */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-blue-500" /> Phone Number <span className="text-red-400">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+1 (555) 000-1234"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`w-full px-4 py-3.5 rounded-lg bg-slate-900 border text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-all ${
                    formErrors.phone ? 'border-red-500 bg-red-950/10' : 'border-slate-700'
                  }`}
                />
                {formErrors.phone && <p className="text-xs text-red-400 font-medium mt-1">{formErrors.phone}</p>}
              </div>

              {/* Age */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-blue-500" /> Age (Years) <span className="text-red-400">*</span>
                </label>
                <input
                  type="number"
                  name="age"
                  min="14"
                  max="100"
                  placeholder="e.g. 28"
                  value={formData.age}
                  onChange={handleChange}
                  className={`w-full px-4 py-3.5 rounded-lg bg-slate-900 border text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-all ${
                    formErrors.age ? 'border-red-500 bg-red-950/10' : 'border-slate-700'
                  }`}
                />
                {formErrors.age && <p className="text-xs text-red-400 font-medium mt-1">{formErrors.age}</p>}
              </div>

              {/* Gender Dropdown */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-blue-500" /> Gender Identity
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 rounded-lg bg-slate-900 border border-slate-700 text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-all"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other / Non-binary</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </div>

              {/* Membership Plan Selection Dropdown */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-lime-400" /> Membership Plan Tier
                </label>
                <select
                  name="selectedPlanId"
                  value={formData.selectedPlanId}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 rounded-lg bg-slate-900 border border-slate-700 text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-all font-semibold"
                >
                  {MEMBERSHIP_PLANS.map(plan => (
                    <option key={plan.id} value={plan.id}>
                      {plan.name} (${plan.price}/month) {plan.isPopular ? '🔥 Popular' : ''}
                    </option>
                  ))}
                </select>
              </div>

              {/* Preferred Workout Time */}
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-blue-500" /> Preferred Workout Window
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    'Morning (6am - 11am)',
                    'Afternoon (11am - 4pm)',
                    'Evening (4pm - 10pm)'
                  ].map((timeOption) => (
                    <label
                      key={timeOption}
                      className={`p-3.5 rounded-lg border cursor-pointer transition-all flex items-center gap-3 text-xs font-medium ${
                        formData.preferredTime === timeOption
                          ? 'bg-blue-600/20 border-blue-500 text-white font-bold shadow-sm'
                          : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-600'
                      }`}
                    >
                      <input
                        type="radio"
                        name="preferredTime"
                        value={timeOption}
                        checked={formData.preferredTime === timeOption}
                        onChange={handleChange}
                        className="accent-blue-500 w-4 h-4"
                      />
                      <span>{timeOption}</span>
                    </label>
                  ))}
                </div>
              </div>

            </div>

             {/* Action Buttons */}
            <div className="pt-6 border-t border-slate-700 flex flex-col sm:flex-row items-center justify-end gap-4">
              <button
                type="button"
                onClick={handleReset}
                disabled={isSaving}
                className="w-full sm:w-auto px-6 py-3.5 rounded-lg bg-slate-900 hover:bg-slate-950 text-slate-400 hover:text-white text-sm font-bold uppercase tracking-wider border border-slate-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset Form</span>
              </button>

              <button
                type="submit"
                disabled={isSaving}
                className="w-full sm:w-auto px-10 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm uppercase tracking-wider shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed min-w-[210px]"
              >
                {isSaving ? (
                  <>
                    <span>Saving to Firestore...</span>
                    <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  </>
                ) : (
                  <>
                    <span>Submit Enrollment</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

            {/* Privacy notice */}
            <div className="flex items-center gap-2 text-[11px] text-slate-500 justify-center sm:justify-start font-medium">
              <ShieldCheck className="w-4 h-4 text-lime-400 shrink-0" />
              <span>No spam or hidden charges. All live class data is kept private in browser storage.</span>
            </div>

          </form>
        )}

      </div>
    </section>
  );
};
