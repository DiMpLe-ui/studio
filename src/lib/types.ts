export type UserProfile = {
  name: string;
  age: number;
  gender: 'male' | 'female';
  activityLevel: 'sedentary' | 'lightlyActive' | 'moderatelyActive' | 'veryActive' | 'extraActive';
  height: number; // in cm
  weight: number; // in kg
};

export type ProgressEntry = {
  date: string; // ISO string
  weight: number; // in kg
  bmi: number;
};

export type Goal = {
  targetWeight?: number; // in kg
  targetBmi?: number;
};

export type BadgeId = 
  | 'first-weigh-in'
  | 'goal-setter'
  | 'consistent-logger-5'
  | 'consistent-logger-10'
  | 'goal-achieved'
  | 'perfect-week';

export type BadgeInfo = {
    id: BadgeId;
    title: string;
    description: string;
    iconUrl: string;
    iconHint: string;
}
