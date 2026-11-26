import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  Trophy, 
  Sparkles, 
  CheckCircle, 
  Flame, 
  Moon, 
  BookOpen, 
  Monitor, 
  ShieldCheck 
} from 'lucide-react';

interface Achievement {
  id: string;
  title: string;
  icon: string;
  category: string;
  description: string;
  progress: number;
  total: number;
  unlocked: boolean;
}

export const GamificationView: React.FC = () => {
  const [achievements, setAchievements] = useState<Achievement[]>([
    {
      id: 'balanced-3',
      title: '3-Day Balanced Gaming',
      icon: '🏆',
      category: 'Play Duration',
      description: 'Kept daily gaming at or below 2.5 hours for 3 consecutive days.',
      progress: 3,
      total: 3,
      unlocked: true,
    },
    {
      id: 'screen-7',
      title: '7-Day Screen-Time Improvement',
      icon: '🏆',
      category: 'Device Exposure',
      description: 'Maintained total non-work screen time within personal limits for 7 days.',
      progress: 5,
      total: 7,
      unlocked: false,
    },
    {
      id: 'sleep-goal',
      title: 'Sleep Goal Achieved',
      icon: '🏆',
      category: 'Sleep Hygiene',
      description: 'Logged at least 7.5 hours of sleep with no screens in bed before sleeping.',
      progress: 4,
      total: 4,
      unlocked: true,
    },
    {
      id: 'study-first',
      title: 'Study Before Gaming',
      icon: '🏆',
      category: 'Priority Order',
      description: 'Completed essential study or work commitments before launching games.',
      progress: 5,
      total: 5,
      unlocked: true,
    },
    {
      id: 'healthy-streak',
      title: 'Healthy Gaming Streak',
      icon: '🏆',
      category: 'Mindful Leisure',
      description: 'Sustained an intentional, balanced digital habit score under 35 for 5 days.',
      progress: 4,
      total: 5,
      unlocked: false,
    },
  ]);

  const [currentStreak, setCurrentStreak] = useState<number>(4);

  const triggerCelebration = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handleCheckIn = () => {
    setCurrentStreak(prev => prev + 1);
    triggerCelebration();
  };

  return (
    <div className="max-w-5xl mx-auto pb-16 space-y-8">
      {/* Title */}
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2 text-xs font-medium text-emerald-600 dark:text-emerald-400 font-mono">
          <ShieldCheck className="h-4 w-4" />
          <span>Digital Wellbeing & Positive Reinforcement</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Digital Balance Badges & Streaks
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
          Reinforce mindful habits, sleep boundaries, and academic priorities. Designed specifically to incentivize digital balance, not excessive playtime.
        </p>
      </div>

      {/* Streak Banner */}
      <div className="rounded-2xl border border-indigo-200 dark:border-indigo-900/60 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-cyan-500/10 p-6 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <div className="h-14 w-14 rounded-2xl bg-amber-500/20 text-amber-500 flex items-center justify-center shrink-0">
            <Flame className="h-8 w-8" />
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400">
              Active Balance Streak
            </div>
            <div className="text-2xl sm:text-3xl font-black font-mono text-slate-900 dark:text-white">
              {currentStreak} Days Consistent
            </div>
            <div className="text-xs text-slate-500">
              Maintained scheduled breaks and sleep hygiene this week!
            </div>
          </div>
        </div>

        <button
          onClick={handleCheckIn}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md hover:bg-indigo-500 transition-all cursor-pointer whitespace-nowrap"
        >
          <Sparkles className="h-4 w-4" />
          Log Today's Balance Check-In
        </button>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {achievements.map((item) => (
          <div
            key={item.id}
            className={`rounded-xl border p-5 space-y-3 transition-all ${
              item.unlocked
                ? 'border-indigo-200 dark:border-indigo-900/60 bg-white dark:bg-slate-900 shadow-sm'
                : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 opacity-80'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-3xl">{item.icon}</span>
              <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                item.unlocked 
                  ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300' 
                  : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}>
                {item.unlocked ? 'Unlocked' : `${item.progress}/${item.total} Days`}
              </span>
            </div>

            <div>
              <div className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">
                {item.category}
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                {item.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                {item.description}
              </p>
            </div>

            {/* Progress Bar */}
            <div className="pt-1">
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    item.unlocked ? 'bg-emerald-500' : 'bg-indigo-500'
                  }`}
                  style={{ width: `${(item.progress / item.total) * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Gamification Philosophy Notice */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/60 p-4 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-3">
        <Sparkles className="h-4 w-4 text-indigo-500 shrink-0" />
        <span>
          <strong>Ethical Gamification Guarantee:</strong> Unlike gaming apps that exploit dopamine loops with lootboxes or grind streaks, this reward system exclusively celebrates rest, screen boundaries, and offline balance.
        </span>
      </div>
    </div>
  );
};
