export interface UserHabitInput {
  age: number;
  gender: 'Male' | 'Female' | 'Other' | 'Prefer not to say';
  
  // Gaming habits
  gaming_hours: number;
  gaming_sessions: number;
  gaming_days_per_week: number;
  gaming_platform: 'Mobile' | 'PC' | 'Console' | 'Multiple';
  game_category: 'Action' | 'Adventure' | 'Battle Royale' | 'Sports' | 'Strategy' | 'RPG' | 'Casual' | 'Other';
  gaming_before_sleep: number; // 0: Never, 1: Rarely, 2: Sometimes, 3: Often, 4: Always
  difficulty_stopping: number; // 0-4
  failed_to_reduce: number; // 0: No, 1: Yes
  gaming_affects_study: number; // 0-4

  // Screen time
  total_screen_time: number;
  non_gaming_screen_time: number;
  smartphone_hours: number;

  // Sleep
  sleep_hours: number;
  device_in_bed: number; // 0-4
  sleep_quality: number; // 1-5 (1: Very Poor, 5: Very Good)

  // Study / Work
  study_hours: number;
  study_interference: number; // 0-4

  // Physical activity
  physical_activity: number;
  exercise_frequency: number; // 0: Never, 1: 1-2, 2: 3-4, 3: 5-7

  // Well-being
  stress_level: number; // 1-10
  mood: number; // 1-5
  daytime_tiredness: number; // 0-4
}

export interface AnalysisResult {
  id?: number;
  timestamp?: string;
  risk_level: 'Low Risk' | 'Moderate Risk' | 'High Risk';
  risk_score: number; // 0-100
  confidence: number; // 0.0 - 1.0
  gaming_risk: number; // 0-100
  screen_risk: number; // 0-100
  sleep_impact: number; // 0-100
  study_impact: number; // 0-100
  lifestyle_impact: number; // 0-100
  recommendations: string[];
}

export interface HistoryRecord extends UserHabitInput, AnalysisResult {
  id: number;
  timestamp: string;
}

export interface DayHabitLog {
  dayName: string;
  gaming_hours: number;
  screen_time: number;
  sleep_hours: number;
  study_hours: number;
  risk_score: number;
}

export interface ModelMetricsData {
  dataset_info: {
    total_samples: number;
    train_samples: number;
    test_samples: number;
    features: string[];
    classes: string[];
  };
  models: {
    [key: string]: {
      accuracy: number;
      precision: number;
      recall: number;
      f1_score: number;
      confusion_matrix: number[][];
    };
  };
  best_model: string;
  feature_importance: Record<string, number>;
}
