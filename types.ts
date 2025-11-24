export interface WeeklyPlanData {
  primaryFocus: string; // e.g., "Recovery week" or "High Intensity"
  fiberGoal: number; // grams
  sleepGoal: number; // hours
  exercisePlan: {
    morning: string;
    evening: string;
  };
  affirmationContext: string;
}

export interface FoodAnalysisResult {
  fiberContent: number; // estimated grams
  isAntiInflammatory: boolean;
  score: number; // 1-10 health score for user's goals
  feedback: string;
}

export interface DailyMetric {
  name: string;
  current: number;
  target: number;
  unit: string;
  color: string;
}

export enum AppState {
  PLANNING = 'PLANNING',
  DASHBOARD = 'DASHBOARD'
}

export interface ChecklistItem {
  id: string;
  text: string;
  category: 'body' | 'mind';
  completed: boolean;
}