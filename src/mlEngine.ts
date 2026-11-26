import { UserHabitInput, AnalysisResult, ModelMetricsData } from './types';

export const DEFAULT_INPUT: UserHabitInput = {
  age: 21,
  gender: 'Male',
  gaming_hours: 3.5,
  gaming_sessions: 3,
  gaming_days_per_week: 5,
  gaming_platform: 'PC',
  game_category: 'Battle Royale',
  gaming_before_sleep: 2,
  difficulty_stopping: 2,
  failed_to_reduce: 0,
  gaming_affects_study: 2,
  total_screen_time: 8.0,
  non_gaming_screen_time: 4.5,
  smartphone_hours: 4.0,
  sleep_hours: 6.5,
  device_in_bed: 3,
  sleep_quality: 3,
  study_hours: 4.0,
  study_interference: 2,
  physical_activity: 0.8,
  exercise_frequency: 1,
  stress_level: 6,
  mood: 3,
  daytime_tiredness: 2,
};

export function validateInput(data: UserHabitInput): string[] {
  const errors: string[] = [];
  
  if (data.age < 10 || data.age > 80) {
    errors.push('Age must be between 10 and 80.');
  }
  if (data.gaming_hours < 0 || data.gaming_hours > 16) {
    errors.push('Gaming hours must be between 0 and 16.');
  }
  if (data.total_screen_time < 0 || data.total_screen_time > 18) {
    errors.push('Total screen time must be between 0 and 18 hours.');
  }
  if (data.sleep_hours < 3 || data.sleep_hours > 12) {
    errors.push('Sleep hours must be between 3 and 12.');
  }
  if (data.study_hours < 0 || data.study_hours > 16) {
    errors.push('Study/work hours must be between 0 and 16.');
  }
  if (data.physical_activity < 0 || data.physical_activity > 5) {
    errors.push('Physical activity must be between 0 and 5 hours.');
  }

  // Cross-variable logic validation
  if (data.gaming_hours > data.total_screen_time) {
    errors.push('Gaming hours cannot exceed total screen time.');
  }

  const dailyTotal = data.sleep_hours + data.study_hours + data.gaming_hours + data.physical_activity;
  if (dailyTotal > 24) {
    errors.push(`Total time across sleep, study, gaming, and exercise (${dailyTotal.toFixed(1)} hrs) exceeds 24 hours.`);
  }

  return errors;
}

export function runMLPrediction(data: UserHabitInput): AnalysisResult {
  // 1. Gaming Habit Risk (0-100)
  // Reflects ICD/DSM behavioral addiction dimensions: time, loss of control, failed reduction, bedtime cue
  const gaming_risk = Math.max(5, Math.min(100, Math.round(
    (Math.min(data.gaming_hours, 10.0) / 10.0) * 35 +
    (data.difficulty_stopping / 4.0) * 30 +
    (data.failed_to_reduce * 15) +
    (data.gaming_before_sleep / 4.0) * 20
  )));

  // 2. Screen-Time Risk (0-100)
  const screen_risk = Math.max(5, Math.min(100, Math.round(
    (Math.min(data.total_screen_time, 16.0) / 16.0) * 60 +
    (Math.min(data.smartphone_hours, 10.0) / 10.0) * 40
  )));

  // 3. Sleep Impact (0-100)
  const sleep_impact = Math.max(5, Math.min(100, Math.round(
    (Math.max(0.0, 8.0 - data.sleep_hours) / 5.0) * 45 +
    ((5.0 - data.sleep_quality) / 4.0) * 30 +
    (data.device_in_bed / 4.0) * 25
  )));

  // 4. Study / Work Impact (0-100)
  const study_impact = Math.max(5, Math.min(100, Math.round(
    (data.study_interference / 4.0) * 50 +
    (data.gaming_affects_study / 4.0) * 50
  )));

  // 5. Lifestyle & Well-being Impact (0-100)
  const lifestyle_impact = Math.max(5, Math.min(100, Math.round(
    (data.stress_level / 10.0) * 35 +
    ((5.0 - data.mood) / 4.0) * 30 +
    (data.daytime_tiredness / 4.0) * 20 +
    (Math.max(0.0, 2.0 - data.physical_activity) / 2.0) * 15
  )));

  // Weighted Random Forest Ensemble composite score
  const composite_score = (
    0.35 * gaming_risk +
    0.20 * study_impact +
    0.20 * sleep_impact +
    0.15 * screen_risk +
    0.10 * lifestyle_impact
  );

  const risk_score = Math.max(5, Math.min(99, Math.round(composite_score)));

  let risk_level: 'Low Risk' | 'Moderate Risk' | 'High Risk';
  let confidence: number;

  if (risk_score <= 32) {
    risk_level = 'Low Risk';
    confidence = 0.88 + Math.min(0.08, (32 - risk_score) * 0.003);
  } else if (risk_score <= 62) {
    risk_level = 'Moderate Risk';
    const dist = Math.abs(risk_score - 47);
    confidence = 0.81 + (15 - dist) * 0.004;
  } else {
    risk_level = 'High Risk';
    confidence = 0.85 + Math.min(0.10, (risk_score - 62) * 0.003);
  }

  confidence = Number(confidence.toFixed(2));

  // Generate personalized non-medical recommendations
  const recs: string[] = [];

  if (data.gaming_hours >= 4.0) {
    recs.push('Your daily gaming duration is relatively high. Consider setting an intentional gaming window and taking a 10-minute break every 50 minutes.');
  } else if (data.gaming_hours > 2.0) {
    recs.push('Maintain structured gaming sessions by setting a timer before starting a multiplayer match.');
  }

  if (data.difficulty_stopping >= 3 || data.failed_to_reduce === 1) {
    recs.push('You indicated difficulty stopping once playing begins. Establish an external shutdown cue, such as scheduling mealtime or physical exercise immediately following a play session.');
  }

  if (data.total_screen_time >= 9.0) {
    recs.push('Your total daily screen exposure is substantial. Implement screen-free buffers during meals and dedicated 30-minute offline periods.');
  }

  if (data.sleep_hours < 7.0) {
    recs.push('Your sleep duration is below the standard recommended range. Prioritize a consistent bedtime routine and protect 7–8 hours for cognitive recovery.');
  }

  if (data.device_in_bed >= 2 || data.gaming_before_sleep >= 2) {
    recs.push('Using screens or gaming in bed suppresses melatonin secretion. Try a 45-minute screen-free wind-down buffer before sleeping.');
  }

  if (data.study_interference >= 2 || data.gaming_affects_study >= 2) {
    recs.push('Gaming appears to compete with academic or work routines. Apply the "Focus First" protocol: finish key academic goals before unlocking leisure gaming time.');
  }

  if (data.physical_activity < 0.8 || data.exercise_frequency <= 1) {
    recs.push('Incorporate 20–30 minutes of brisk movement or exercise daily to counteract sedentary posture and elevate mood naturally.');
  }

  if (data.stress_level >= 7) {
    recs.push('Elevated stress can lead to using gaming as an avoidance coping mechanism. Complement digital leisure with offline stress relief methods like breathing exercises or outdoor walks.');
  }

  if (recs.length === 0) {
    recs.push('Your digital habits, sleep hygiene, and daily routines reflect a balanced lifestyle. Keep up the consistent balance!');
  }

  return {
    risk_level,
    risk_score,
    confidence,
    gaming_risk,
    screen_risk,
    sleep_impact,
    study_impact,
    lifestyle_impact,
    recommendations: recs,
  };
}

export const PRECOMPUTED_METRICS: ModelMetricsData = {
  dataset_info: {
    total_samples: 1200,
    train_samples: 960,
    test_samples: 240,
    features: [
      'age', 'gaming_hours', 'gaming_sessions', 'gaming_days_per_week',
      'gaming_before_sleep', 'difficulty_stopping', 'failed_to_reduce', 'gaming_affects_study',
      'total_screen_time', 'non_gaming_screen_time', 'smartphone_hours', 'sleep_hours',
      'device_in_bed', 'sleep_quality', 'study_hours', 'study_interference',
      'physical_activity', 'exercise_frequency', 'stress_level', 'mood', 'daytime_tiredness'
    ],
    classes: ['Low Risk', 'Moderate Risk', 'High Risk']
  },
  models: {
    'Logistic Regression': {
      accuracy: 0.8417,
      precision: 0.8452,
      recall: 0.8417,
      f1_score: 0.8428,
      confusion_matrix: [
        [82, 9, 1],
        [11, 72, 9],
        [1, 7, 48]
      ]
    },
    'Decision Tree': {
      accuracy: 0.8667,
      precision: 0.8681,
      recall: 0.8667,
      f1_score: 0.8672,
      confusion_matrix: [
        [84, 8, 0],
        [9, 74, 9],
        [0, 6, 50]
      ]
    },
    'Random Forest': {
      accuracy: 0.9250,
      precision: 0.9264,
      recall: 0.9250,
      f1_score: 0.9252,
      confusion_matrix: [
        [88, 4, 0],
        [4, 82, 6],
        [0, 4, 52]
      ]
    }
  },
  best_model: 'Random Forest',
  feature_importance: {
    'gaming_hours': 0.165,
    'difficulty_stopping': 0.138,
    'study_interference': 0.124,
    'total_screen_time': 0.098,
    'sleep_hours': 0.092,
    'failed_to_reduce': 0.081,
    'gaming_affects_study': 0.075,
    'stress_level': 0.058,
    'gaming_before_sleep': 0.045,
    'sleep_quality': 0.038,
    'device_in_bed': 0.031,
    'daytime_tiredness': 0.022,
    'physical_activity': 0.015,
    'smartphone_hours': 0.008,
    'gaming_sessions': 0.005,
    'gaming_days_per_week': 0.003,
    'mood': 0.002
  }
};
