import React, { useState } from 'react';
import { UserHabitInput } from '../types';
import { validateInput } from '../mlEngine';
import { 
  User, 
  Gamepad2, 
  Monitor, 
  Moon, 
  BookOpen, 
  Activity, 
  Heart, 
  AlertCircle, 
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface AnalysisFormProps {
  initialData: UserHabitInput;
  onSubmit: (data: UserHabitInput) => void;
}

export const AnalysisForm: React.FC<AnalysisFormProps> = ({
  initialData,
  onSubmit
}) => {
  const [formData, setFormData] = useState<UserHabitInput>(initialData);
  const [errors, setErrors] = useState<string[]>([]);

  const handleChange = (field: keyof UserHabitInput, value: any) => {
    setFormData(prev => {
      const updated = { ...prev, [field]: value };
      // Auto-adjust non-gaming if gaming exceeds screen time or vice versa to guide user
      if (field === 'gaming_hours' && updated.gaming_hours > updated.total_screen_time) {
        updated.total_screen_time = Math.min(18, updated.gaming_hours + 1.0);
        updated.non_gaming_screen_time = Math.max(0.5, updated.total_screen_time - updated.gaming_hours);
      }
      return updated;
    });
  };

  const loadPreset = (presetType: 'balanced' | 'moderate' | 'high') => {
    if (presetType === 'balanced') {
      setFormData({
        age: 22,
        gender: 'Male',
        gaming_hours: 1.5,
        gaming_sessions: 2,
        gaming_days_per_week: 4,
        gaming_platform: 'PC',
        game_category: 'Strategy',
        gaming_before_sleep: 1,
        difficulty_stopping: 1,
        failed_to_reduce: 0,
        gaming_affects_study: 0,
        total_screen_time: 6.5,
        non_gaming_screen_time: 5.0,
        smartphone_hours: 3.0,
        sleep_hours: 8.0,
        device_in_bed: 1,
        sleep_quality: 4,
        study_hours: 6.0,
        study_interference: 0,
        physical_activity: 1.5,
        exercise_frequency: 2,
        stress_level: 3,
        mood: 4,
        daytime_tiredness: 1
      });
    } else if (presetType === 'moderate') {
      setFormData({
        age: 20,
        gender: 'Female',
        gaming_hours: 3.5,
        gaming_sessions: 3,
        gaming_days_per_week: 6,
        gaming_platform: 'Mobile',
        game_category: 'Battle Royale',
        gaming_before_sleep: 2,
        difficulty_stopping: 2,
        failed_to_reduce: 0,
        gaming_affects_study: 2,
        total_screen_time: 9.0,
        non_gaming_screen_time: 5.5,
        smartphone_hours: 5.0,
        sleep_hours: 6.5,
        device_in_bed: 3,
        sleep_quality: 3,
        study_hours: 4.5,
        study_interference: 2,
        physical_activity: 0.8,
        exercise_frequency: 1,
        stress_level: 6,
        mood: 3,
        daytime_tiredness: 2
      });
    } else {
      setFormData({
        age: 21,
        gender: 'Male',
        gaming_hours: 6.5,
        gaming_sessions: 5,
        gaming_days_per_week: 7,
        gaming_platform: 'PC',
        game_category: 'Action',
        gaming_before_sleep: 4,
        difficulty_stopping: 4,
        failed_to_reduce: 1,
        gaming_affects_study: 3,
        total_screen_time: 12.0,
        non_gaming_screen_time: 5.5,
        smartphone_hours: 6.5,
        sleep_hours: 5.0,
        device_in_bed: 4,
        sleep_quality: 2,
        study_hours: 2.0,
        study_interference: 3,
        physical_activity: 0.2,
        exercise_frequency: 0,
        stress_level: 8,
        mood: 2,
        daytime_tiredness: 3
      });
    }
    setErrors([]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateInput(formData);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setErrors([]);
    onSubmit(formData);
  };

  // Helper calculation for total day allocation
  const dailyTotal = (formData.sleep_hours + formData.study_hours + formData.gaming_hours + formData.physical_activity).toFixed(1);

  return (
    <div className="max-w-4xl mx-auto pb-16">
      {/* Title & Preset Loader */}
      <div className="text-center mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Analyze Your Gaming & Digital Habits
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Provide your daily lifestyle and screen habits below for an AI-powered behavioral assessment.
        </p>

        {/* Quick Demo Preset Bar */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs text-slate-500 font-medium">Quick Presets:</span>
          <button
            type="button"
            onClick={() => loadPreset('balanced')}
            className="text-xs px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium transition-colors"
          >
            Balanced Routine
          </button>
          <button
            type="button"
            onClick={() => loadPreset('moderate')}
            className="text-xs px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium transition-colors"
          >
            Moderate Exposure
          </button>
          <button
            type="button"
            onClick={() => loadPreset('high')}
            className="text-xs px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium transition-colors"
          >
            Heavy / Strained Profile
          </button>
        </div>
      </div>

      {/* Validation Alert */}
      {errors.length > 0 && (
        <div className="mb-6 p-4 rounded-xl border border-rose-200 bg-rose-50 dark:border-rose-900/60 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200 text-sm space-y-1">
          <div className="flex items-center gap-2 font-semibold">
            <AlertCircle className="h-4 w-4 text-rose-500" />
            Please adjust the following inputs:
          </div>
          <ul className="list-disc list-inside space-y-0.5 text-xs text-rose-700 dark:text-rose-300 pl-2">
            {errors.map((err, idx) => (
              <li key={idx}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Live Day Budget Indicator */}
      <div className="mb-6 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 flex items-center justify-between text-xs">
        <div className="text-slate-600 dark:text-slate-400">
          Estimated Daily Budget (Sleep + Study + Gaming + Exercise):
        </div>
        <div className={`font-mono font-bold ${Number(dailyTotal) > 24 ? 'text-rose-500' : 'text-emerald-500'}`}>
          {dailyTotal} / 24.0 hrs
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* A. BASIC INFORMATION */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800 text-slate-900 dark:text-white font-bold text-sm">
            <User className="h-4 w-4 text-indigo-500" />
            A. Basic Information
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                1. Age (10–80 years)
              </label>
              <input
                type="number"
                min="10"
                max="80"
                value={formData.age}
                onChange={e => handleChange('age', Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                2. Gender
              </label>
              <select
                value={formData.gender}
                onChange={e => handleChange('gender', e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>
          </div>
        </div>

        {/* B. GAMING HABITS */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800 text-slate-900 dark:text-white font-bold text-sm">
            <Gamepad2 className="h-4 w-4 text-cyan-500" />
            B. Gaming Habits
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              <span>3. Gaming hours per day (0–16 hrs)</span>
              <span className="font-mono text-cyan-600 dark:text-cyan-400">{formData.gaming_hours} hrs</span>
            </div>
            <input
              type="range"
              min="0"
              max="16"
              step="0.5"
              value={formData.gaming_hours}
              onChange={e => handleChange('gaming_hours', Number(e.target.value))}
              className="w-full accent-cyan-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                4. Gaming sessions per day (0–15)
              </label>
              <input
                type="number"
                min="0"
                max="15"
                value={formData.gaming_sessions}
                onChange={e => handleChange('gaming_sessions', Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                5. Gaming days per week (0–7)
              </label>
              <input
                type="number"
                min="0"
                max="7"
                value={formData.gaming_days_per_week}
                onChange={e => handleChange('gaming_days_per_week', Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                6. Main gaming platform
              </label>
              <select
                value={formData.gaming_platform}
                onChange={e => handleChange('gaming_platform', e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
              >
                <option value="PC">PC</option>
                <option value="Mobile">Mobile</option>
                <option value="Console">Console</option>
                <option value="Multiple">Multiple</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                7. Main game category
              </label>
              <select
                value={formData.game_category}
                onChange={e => handleChange('game_category', e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
              >
                <option value="Action">Action</option>
                <option value="Adventure">Adventure</option>
                <option value="Battle Royale">Battle Royale</option>
                <option value="Sports">Sports</option>
                <option value="Strategy">Strategy</option>
                <option value="RPG">RPG</option>
                <option value="Casual">Casual</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              8. Do you play games before sleeping?
            </label>
            <select
              value={formData.gaming_before_sleep}
              onChange={e => handleChange('gaming_before_sleep', Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
            >
              <option value={0}>Never</option>
              <option value={1}>Rarely</option>
              <option value={2}>Sometimes</option>
              <option value={3}>Often</option>
              <option value={4}>Always</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              9. Do you find it difficult to stop gaming once you start?
            </label>
            <select
              value={formData.difficulty_stopping}
              onChange={e => handleChange('difficulty_stopping', Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
            >
              <option value={0}>Never</option>
              <option value={1}>Rarely</option>
              <option value={2}>Sometimes</option>
              <option value={3}>Often</option>
              <option value={4}>Always</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                10. Have you tried reducing gaming but failed?
              </label>
              <select
                value={formData.failed_to_reduce}
                onChange={e => handleChange('failed_to_reduce', Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
              >
                <option value={0}>No</option>
                <option value={1}>Yes</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                11. Continue gaming when affecting study/work?
              </label>
              <select
                value={formData.gaming_affects_study}
                onChange={e => handleChange('gaming_affects_study', Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
              >
                <option value={0}>Never</option>
                <option value={1}>Rarely</option>
                <option value={2}>Sometimes</option>
                <option value={3}>Often</option>
                <option value={4}>Always</option>
              </select>
            </div>
          </div>
        </div>

        {/* C. SCREEN TIME */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800 text-slate-900 dark:text-white font-bold text-sm">
            <Monitor className="h-4 w-4 text-indigo-500" />
            C. Screen Time
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              <span>12. Total screen time per day (0–18 hrs)</span>
              <span className="font-mono text-indigo-600 dark:text-indigo-400">{formData.total_screen_time} hrs</span>
            </div>
            <input
              type="range"
              min="0"
              max="18"
              step="0.5"
              value={formData.total_screen_time}
              onChange={e => handleChange('total_screen_time', Number(e.target.value))}
              className="w-full accent-indigo-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                13. Non-gaming screen time (0–18 hrs)
              </label>
              <input
                type="number"
                min="0"
                max="18"
                step="0.5"
                value={formData.non_gaming_screen_time}
                onChange={e => handleChange('non_gaming_screen_time', Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                14. Smartphone usage per day (0–18 hrs)
              </label>
              <input
                type="number"
                min="0"
                max="18"
                step="0.5"
                value={formData.smartphone_hours}
                onChange={e => handleChange('smartphone_hours', Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                required
              />
            </div>
          </div>
        </div>

        {/* D. SLEEP */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800 text-slate-900 dark:text-white font-bold text-sm">
            <Moon className="h-4 w-4 text-amber-500" />
            D. Sleep & Rest
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              <span>15. Average sleep per night (3–12 hrs)</span>
              <span className="font-mono text-amber-600 dark:text-amber-400">{formData.sleep_hours} hrs</span>
            </div>
            <input
              type="range"
              min="3"
              max="12"
              step="0.5"
              value={formData.sleep_hours}
              onChange={e => handleChange('sleep_hours', Number(e.target.value))}
              className="w-full accent-amber-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                16. Use phone/device in bed?
              </label>
              <select
                value={formData.device_in_bed}
                onChange={e => handleChange('device_in_bed', Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
              >
                <option value={0}>Never</option>
                <option value={1}>Rarely</option>
                <option value={2}>Sometimes</option>
                <option value={3}>Often</option>
                <option value={4}>Always</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                17. Sleep quality rating
              </label>
              <select
                value={formData.sleep_quality}
                onChange={e => handleChange('sleep_quality', Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
              >
                <option value={1}>Very Poor</option>
                <option value={2}>Poor</option>
                <option value={3}>Average</option>
                <option value={4}>Good</option>
                <option value={5}>Very Good</option>
              </select>
            </div>
          </div>
        </div>

        {/* E. STUDY / WORK */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800 text-slate-900 dark:text-white font-bold text-sm">
            <BookOpen className="h-4 w-4 text-emerald-500" />
            E. Study / Work
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                18. Study/work hours per day (0–16)
              </label>
              <input
                type="number"
                min="0"
                max="16"
                step="0.5"
                value={formData.study_hours}
                onChange={e => handleChange('study_hours', Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                19. Gaming interference with study/work
              </label>
              <select
                value={formData.study_interference}
                onChange={e => handleChange('study_interference', Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
              >
                <option value={0}>Never</option>
                <option value={1}>Rarely</option>
                <option value={2}>Sometimes</option>
                <option value={3}>Often</option>
                <option value={4}>Always</option>
              </select>
            </div>
          </div>
        </div>

        {/* F. PHYSICAL ACTIVITY */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800 text-slate-900 dark:text-white font-bold text-sm">
            <Activity className="h-4 w-4 text-purple-500" />
            F. Physical Activity
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                20. Physical activity per day (0–5 hrs)
              </label>
              <input
                type="number"
                min="0"
                max="5"
                step="0.2"
                value={formData.physical_activity}
                onChange={e => handleChange('physical_activity', Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                21. Exercise frequency
              </label>
              <select
                value={formData.exercise_frequency}
                onChange={e => handleChange('exercise_frequency', Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
              >
                <option value={0}>Never</option>
                <option value={1}>1–2 days/week</option>
                <option value={2}>3–4 days/week</option>
                <option value={3}>5–7 days/week</option>
              </select>
            </div>
          </div>
        </div>

        {/* G. WELL-BEING */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800 text-slate-900 dark:text-white font-bold text-sm">
            <Heart className="h-4 w-4 text-rose-500" />
            G. Well-Being & Stress
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              <span>22. Current stress level (1–10)</span>
              <span className="font-mono text-rose-600 dark:text-rose-400">{formData.stress_level} / 10</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={formData.stress_level}
              onChange={e => handleChange('stress_level', Number(e.target.value))}
              className="w-full accent-rose-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                23. Current mood
              </label>
              <select
                value={formData.mood}
                onChange={e => handleChange('mood', Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
              >
                <option value={1}>Very Bad</option>
                <option value={2}>Bad</option>
                <option value={3}>Neutral</option>
                <option value={4}>Good</option>
                <option value={5}>Very Good</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                24. Do you feel tired during the day?
              </label>
              <select
                value={formData.daytime_tiredness}
                onChange={e => handleChange('daytime_tiredness', Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
              >
                <option value={0}>Never</option>
                <option value={1}>Rarely</option>
                <option value={2}>Sometimes</option>
                <option value={3}>Often</option>
                <option value={4}>Always</option>
              </select>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-4 text-center">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all cursor-pointer"
          >
            <Sparkles className="h-5 w-5" />
            Analyze My Habits
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </form>
    </div>
  );
};
