import React, { useState } from 'react';
import { DayHabitLog } from '../types';
import { 
  Calendar, 
  Clock, 
  Moon, 
  BookOpen, 
  Monitor, 
  Gamepad2, 
  Sparkles, 
  CheckCircle2, 
  Info 
} from 'lucide-react';

export const WeeklyTracker: React.FC = () => {
  const [weekData, setWeekData] = useState<DayHabitLog[]>([
    { dayName: 'Monday', gaming_hours: 2.0, screen_time: 7.0, sleep_hours: 8.0, study_hours: 5.5, risk_score: 26 },
    { dayName: 'Tuesday', gaming_hours: 2.5, screen_time: 7.5, sleep_hours: 7.5, study_hours: 5.0, risk_score: 31 },
    { dayName: 'Wednesday', gaming_hours: 2.0, screen_time: 6.5, sleep_hours: 8.0, study_hours: 6.0, risk_score: 24 },
    { dayName: 'Thursday', gaming_hours: 3.0, screen_time: 8.0, sleep_hours: 7.0, study_hours: 4.5, risk_score: 42 },
    { dayName: 'Friday', gaming_hours: 4.0, screen_time: 9.5, sleep_hours: 6.5, study_hours: 3.5, risk_score: 55 },
    { dayName: 'Saturday', gaming_hours: 5.5, screen_time: 11.0, sleep_hours: 6.0, study_hours: 2.0, risk_score: 68 },
    { dayName: 'Sunday', gaming_hours: 4.5, screen_time: 10.0, sleep_hours: 7.0, study_hours: 3.0, risk_score: 52 },
  ]);

  const handleUpdate = (index: number, field: keyof DayHabitLog, val: number) => {
    setWeekData(prev => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [field]: val };
      // Recalculate dynamic day risk score
      const g = copy[index].gaming_hours;
      const s = copy[index].screen_time;
      const sl = copy[index].sleep_hours;
      const st = copy[index].study_hours;
      const rawScore = Math.round((g * 7) + (s * 3) + Math.max(0, 8 - sl) * 8 - (st * 2));
      copy[index].risk_score = Math.max(10, Math.min(95, rawScore));
      return copy;
    });
  };

  // Compute Weekly Averages
  const avgGaming = (weekData.reduce((acc, d) => acc + d.gaming_hours, 0) / 7).toFixed(1);
  const avgScreen = (weekData.reduce((acc, d) => acc + d.screen_time, 0) / 7).toFixed(1);
  const avgSleep = (weekData.reduce((acc, d) => acc + d.sleep_hours, 0) / 7).toFixed(1);
  const avgStudy = (weekData.reduce((acc, d) => acc + d.study_hours, 0) / 7).toFixed(1);
  const avgRisk = Math.round(weekData.reduce((acc, d) => acc + d.risk_score, 0) / 7);

  const getDayRiskBadge = (score: number) => {
    if (score <= 32) return 'text-emerald-500 bg-emerald-500/10';
    if (score <= 62) return 'text-amber-500 bg-amber-500/10';
    return 'text-rose-500 bg-rose-500/10';
  };

  return (
    <div className="max-w-6xl mx-auto pb-16 space-y-8">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Weekly Habit Tracking & Analysis
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Monitor your digital habits across Monday through Sunday with dynamic daily updates and weekly averages.
        </p>
      </div>

      {/* Weekly Averages Banner */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
        <div className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-4 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-indigo-500" />
          7-Day Aggregate Performance
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
            <div className="text-xs text-slate-500 flex items-center gap-1.5">
              <Gamepad2 className="h-3.5 w-3.5 text-indigo-500" />
              Avg Gaming
            </div>
            <div className="text-xl font-bold font-mono text-slate-900 dark:text-white mt-1">
              {avgGaming} <span className="text-xs font-sans text-slate-400">hrs/day</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
            <div className="text-xs text-slate-500 flex items-center gap-1.5">
              <Monitor className="h-3.5 w-3.5 text-cyan-500" />
              Avg Screen Time
            </div>
            <div className="text-xl font-bold font-mono text-slate-900 dark:text-white mt-1">
              {avgScreen} <span className="text-xs font-sans text-slate-400">hrs/day</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
            <div className="text-xs text-slate-500 flex items-center gap-1.5">
              <Moon className="h-3.5 w-3.5 text-amber-500" />
              Average Sleep
            </div>
            <div className="text-xl font-bold font-mono text-slate-900 dark:text-white mt-1">
              {avgSleep} <span className="text-xs font-sans text-slate-400">hrs/night</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
            <div className="text-xs text-slate-500 flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5 text-emerald-500" />
              Avg Study Time
            </div>
            <div className="text-xl font-bold font-mono text-slate-900 dark:text-white mt-1">
              {avgStudy} <span className="text-xs font-sans text-slate-400">hrs/day</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 col-span-2 sm:col-span-1">
            <div className="text-xs text-slate-500">Average Risk Score</div>
            <div className="text-xl font-bold font-mono text-indigo-600 dark:text-cyan-400 mt-1">
              {avgRisk} <span className="text-xs font-sans text-slate-400">/ 100</span>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Tracking Cards Grid */}
      <div className="space-y-4">
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Daily Log Editor (Click numbers to edit your daily hours)
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-3">
          {weekData.map((day, idx) => (
            <div 
              key={day.dayName}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3 shadow-sm hover:border-indigo-400 dark:hover:border-indigo-600 transition-colors"
            >
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                <span className="font-bold text-xs text-slate-900 dark:text-white">{day.dayName}</span>
                <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${getDayRiskBadge(day.risk_score)}`}>
                  {day.risk_score} pts
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div>
                  <div className="text-[11px] text-slate-500 flex justify-between">
                    <span>Gaming:</span>
                    <span className="font-mono">{day.gaming_hours}h</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    step="0.5"
                    value={day.gaming_hours}
                    onChange={e => handleUpdate(idx, 'gaming_hours', Number(e.target.value))}
                    className="w-full accent-indigo-500 h-1"
                  />
                </div>

                <div>
                  <div className="text-[11px] text-slate-500 flex justify-between">
                    <span>Screen:</span>
                    <span className="font-mono">{day.screen_time}h</span>
                  </div>
                  <input
                    type="range"
                    min="2"
                    max="14"
                    step="0.5"
                    value={day.screen_time}
                    onChange={e => handleUpdate(idx, 'screen_time', Number(e.target.value))}
                    className="w-full accent-cyan-500 h-1"
                  />
                </div>

                <div>
                  <div className="text-[11px] text-slate-500 flex justify-between">
                    <span>Sleep:</span>
                    <span className="font-mono">{day.sleep_hours}h</span>
                  </div>
                  <input
                    type="range"
                    min="4"
                    max="10"
                    step="0.5"
                    value={day.sleep_hours}
                    onChange={e => handleUpdate(idx, 'sleep_hours', Number(e.target.value))}
                    className="w-full accent-amber-500 h-1"
                  />
                </div>

                <div>
                  <div className="text-[11px] text-slate-500 flex justify-between">
                    <span>Study:</span>
                    <span className="font-mono">{day.study_hours}h</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    step="0.5"
                    value={day.study_hours}
                    onChange={e => handleUpdate(idx, 'study_hours', Number(e.target.value))}
                    className="w-full accent-emerald-500 h-1"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Auto-Generated Weekly Report Card */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800 font-bold text-sm text-slate-900 dark:text-white">
          <Calendar className="h-4 w-4 text-indigo-500" />
          Weekly Digital Habit Summary Report
        </div>

        <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <p>
            • <strong>Weekday vs Weekend Drift:</strong> Your gaming hours increased significantly over Friday and Saturday (+2.5 hrs above weekday averages), leading to weekend sleep curtailment.
          </p>
          <p>
            • <strong>Academic Consistency:</strong> Strongest focus routines occurred on Monday and Wednesday (5.5–6.0 study hours) while keeping gaming below 2.5 hours.
          </p>
          <p>
            • <strong>Key Action for Next Week:</strong> Establish a Saturday evening gaming curfew at 11:00 PM to avoid carrying cumulative sleep debt into the start of the week.
          </p>
        </div>
      </div>
    </div>
  );
};
