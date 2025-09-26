"use client";

import React, { createContext, useContext, useState, ReactNode, useMemo } from 'react';
import type { UserProfile, ProgressEntry, Goal, BadgeId } from '@/lib/types';
import { useToast } from './use-toast';

// Initial Data
const initialProfile: UserProfile = {
  name: 'Alex Doe',
  age: 30,
  gender: 'male',
  activityLevel: 'moderatelyActive',
  height: 180, // in cm
  weight: 75, // in kg
};

const initialGoals: Goal = {
  targetWeight: 72,
  targetBmi: 22.5,
};

const initialProgress: ProgressEntry[] = [
  { date: new Date('2024-06-01').toISOString(), weight: 78, bmi: 24.1 },
  { date: new Date('2024-06-15').toISOString(), weight: 76.5, bmi: 23.6 },
  { date: new Date('2024-07-01').toISOString(), weight: 75, bmi: 23.1 },
];

interface UserDataContextType {
  profile: UserProfile;
  setProfile: (profile: UserProfile) => void;
  goals: Goal;
  setGoals: (goals: Goal) => void;
  progress: ProgressEntry[];
  addProgress: (entry: Omit<ProgressEntry, 'bmi' | 'date'> & { date: string }) => void;
  badges: { id: BadgeId, earned: boolean }[];
}

const UserDataContext = createContext<UserDataContextType | undefined>(undefined);

export const UserDataProvider = ({ children }: { children: ReactNode }) => {
  const [profile, setProfileState] = useState<UserProfile>(initialProfile);
  const [goals, setGoalsState] = useState<Goal>(initialGoals);
  const [progress, setProgress] = useState<ProgressEntry[]>(initialProgress);
  const { toast } = useToast();

  const setProfile = (newProfile: UserProfile) => {
    setProfileState(newProfile);
    toast({ title: "Profile Updated", description: "Your profile information has been saved." });
  };
  
  const setGoals = (newGoals: Goal) => {
    setGoalsState(newGoals);
    toast({ title: "Goals Updated", description: "Your new goals have been set." });
  };

  const addProgress = (entry: Omit<ProgressEntry, 'bmi' | 'date'> & { date: string }) => {
    const heightInMeters = profile.height / 100;
    const newBmi = parseFloat((entry.weight / (heightInMeters * heightInMeters)).toFixed(1));
    const newEntry: ProgressEntry = { ...entry, date: new Date(entry.date).toISOString(), bmi: newBmi };
    
    setProgress(prev => [...prev, newEntry].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
    toast({ title: "Progress Logged", description: `New weight of ${entry.weight}kg has been recorded.` });
  };

  const badges = useMemo(() => {
    const earnedBadges: Set<BadgeId> = new Set();
    
    if (progress.length > 0) earnedBadges.add('first-weigh-in');
    if (goals.targetWeight) earnedBadges.add('goal-setter');
    if (progress.length >= 5) earnedBadges.add('consistent-logger-5');
    if (progress.length >= 10) earnedBadges.add('consistent-logger-10');
    if (progress.length > 0 && progress[progress.length - 1].weight <= (goals.targetWeight || Infinity)) earnedBadges.add('goal-achieved');

    const allBadgeIds: BadgeId[] = ['first-weigh-in', 'goal-setter', 'consistent-logger-5', 'consistent-logger-10', 'goal-achieved', 'perfect-week'];
    
    return allBadgeIds.map(id => ({
      id,
      earned: earnedBadges.has(id),
    }));
  }, [progress, goals]);

  const value = {
    profile,
    setProfile,
    goals,
    setGoals,
    progress,
    addProgress,
    badges,
  };

  return (
    <UserDataContext.Provider value={value}>
      {children}
    </UserDataContext.Provider>
  );
};

export const useUserData = () => {
  const context = useContext(UserDataContext);
  if (context === undefined) {
    throw new Error('useUserData must be used within a UserDataProvider');
  }
  return context;
};
