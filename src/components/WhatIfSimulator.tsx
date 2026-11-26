import React, { useState, useMemo } from 'react';
import { UserHabitInput } from '../types';
import { runMLPrediction } from '../mlEngine';
import { 
  Sliders, 
  TrendingDown, 
  Sparkles, 
  AlertTriangle, 
  ArrowRight,
  ShieldCheck,
  ShieldAlert,
  Shield
} from 'lucide-react';

interface WhatIfSimulatorProps {
  currentInput: UserHabitInput;
}

export const WhatIfSimulator: React.FC<WhatIfSimulatorProps> = ({ currentInput }) => {
  // Current prediction
  const currentResult = useMemo(() => runMLPrediction(currentInput), [currentInput]);

  // Simulated state adjustments
  const [simGaming, setSimGaming] = useState<number>(Math.max(1.0, currentInput.gaming_hours - 1.5));
  const [simScreen, setSimScreen] = useState<number>(Math.max(4.0, currentInput.total_screen_time - 2.0));
  const [simSleep, setSimSleep] = useState<number>(Math.min(8.5, Math.max(7.0, currentInput.sleep_hours + 1.0)));
  const [simStudy, setSimStudy] = useState<number>(Math.min(10.0, currentInput.study_hours + 1.0));
  const [simActivity, setSimActivity] = useState<number>(Math.min(3.0, currentInput.physical_activity + 0.7));

  // Compute simulated prediction
  const simulatedInput: UserHabitInput = useMemo(() => {
    return {
      ...currentInput,
      gaming_hours: simGaming,
      total_screen_time: Math.max(simGaming + 0.5, simScreen),
      non_gaming_screen_time: Math.max(0.5, simScreen - simGaming),
      sleep_hours: simSleep,
      study_hours: simStudy,
      physical_activity: simActivity,
      // If gaming hours drastically reduced, adjust behavioral difficulty cues slightly to reflect progress
      difficulty_stopping: simGaming < 3.0 ? Math.max(0, currentInput.difficulty_stopping - 1) : currentInput.difficulty_stopping,
      gaming_before_sleep: simGaming < 3.0 ? Math.max(0, currentInput.gaming_before_sleep - 1) : currentInput.gaming_before_sleep,
    };
  }, [currentInput, simGaming, simScreen, simSleep, simStudy, simActivity]);

  const simulatedResult = useMemo(() => runMLPrediction(simulatedInput), [simulatedInput]);

  // Delta calculation
  const scoreDelta = currentResult.risk_score - simulatedResult.risk_score;
  const isImproved = scoreDelta > 0;

  const getRiskBadge = (level: string) => {
    switch (level) {
      case 'Low Risk':
        return { text: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20', icon: ShieldCheck };
      case 'Moderate Risk':
        return { text: 'text-amber-500 bg-amber-500/10 border-amber-500/20', icon: Shield };
      case 'High Risk':
      default:
        return { text: 'text-rose-500 bg-rose-500/10 border-rose-500/20', icon: ShieldAlert };
    }
  };

  const currentBadge = getRiskBadge(currentResult.risk_level);
  const simBadge = getRiskBadge(simulatedResult.risk_level);

  return (
    <div className="max-w-4xl mx-auto pb-16 space-y-8">
      {/* Title */}
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2 text-xs font-medium text-indigo-600 dark:text-cyan-400 font-mono">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Interactive Predictive Engine</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          See How Small Changes Could Affect Your Digital Habit Risk
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
          Test "What-If" scenarios to project how adjusting your daily routine shifts your machine learning risk score.
        </p>
      </div>

      {/* Comparison Scoreboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Current State */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
          <div className="text-xs uppercase tracking-wider font-semibold text-slate-400">
            Current Profile
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black font-mono text-slate-900 dark:text-white">
              {currentResult.risk_score}
            </span>
            <span className="text-sm text-slate-400 font-mono">/100</span>
          </div>
          <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold border ${currentBadge.text}`}>
            <currentBadge.icon className="h-3.5 w-3.5" />
            <span>{currentResult.risk_level}</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">
            Based on your baseline assessment
          </p>
        </div>

        {/* Delta Improvement Banner */}
        <div className="rounded-xl border border-indigo-200 dark:border-indigo-900/60 bg-gradient-to-br from-indigo-50 to-cyan-50/50 dark:from-indigo-950/40 dark:to-cyan-950/20 p-6 flex flex-col justify-center items-center text-center space-y-2">
          <div className="text-xs font-semibold text-indigo-600 dark:text-cyan-400 uppercase tracking-wider">
            Projected Shift
          </div>
          <div className="flex items-center gap-2">
            <TrendingDown className={`h-8 w-8 ${isImproved ? 'text-emerald-500' : 'text-slate-400'}`} />
            <span className="text-4xl font-extrabold font-mono text-slate-900 dark:text-white">
              {Math.abs(scoreDelta)}
            </span>
          </div>
          <div className="text-xs font-medium text-slate-600 dark:text-slate-300">
            {isImproved ? 'Points Risk Reduction' : 'No significant change'}
          </div>
        </div>

        {/* Simulated State */}
        <div className="rounded-xl border border-cyan-200 dark:border-cyan-900/60 bg-white dark:bg-slate-900 p-6 space-y-3">
          <div className="text-xs uppercase tracking-wider font-semibold text-cyan-600 dark:text-cyan-400">
            After Simulated Habits
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black font-mono text-cyan-600 dark:text-cyan-400">
              {simulatedResult.risk_score}
            </span>
            <span className="text-sm text-slate-400 font-mono">/100</span>
          </div>
          <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold border ${simBadge.text}`}>
            <simBadge.icon className="h-3.5 w-3.5" />
            <span>{simulatedResult.risk_level}</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">
            Simulated output from ML model
          </p>
        </div>
      </div>

      {/* Simulator Control Sliders */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-100 dark:border-slate-800 font-bold text-sm text-slate-900 dark:text-white">
          <Sliders className="h-4 w-4 text-cyan-500" />
          <span>Interactive Habit Sliders (Current → Simulated)</span>
        </div>

        <div className="space-y-5">
          {/* 1. Gaming hours */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <span>Gaming Hours per Day</span>
              <span className="font-mono">
                Current: <strong className="text-slate-500">{currentInput.gaming_hours}h</strong> → New: <strong className="text-cyan-500">{simGaming}h</strong>
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="14"
              step="0.5"
              value={simGaming}
              onChange={e => setSimGaming(Number(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          {/* 2. Total Screen Time */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <span>Total Screen Time</span>
              <span className="font-mono">
                Current: <strong className="text-slate-500">{currentInput.total_screen_time}h</strong> → New: <strong className="text-indigo-500">{simScreen}h</strong>
              </span>
            </div>
            <input
              type="range"
              min={simGaming}
              max="16"
              step="0.5"
              value={simScreen}
              onChange={e => setSimScreen(Number(e.target.value))}
              className="w-full accent-indigo-500 cursor-pointer"
            />
          </div>

          {/* 3. Sleep Hours */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <span>Average Sleep per Night</span>
              <span className="font-mono">
                Current: <strong className="text-slate-500">{currentInput.sleep_hours}h</strong> → New: <strong className="text-amber-500">{simSleep}h</strong>
              </span>
            </div>
            <input
              type="range"
              min="4"
              max="11"
              step="0.5"
              value={simSleep}
              onChange={e => setSimSleep(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* 4. Study Hours */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <span>Study / Work Focus Hours</span>
              <span className="font-mono">
                Current: <strong className="text-slate-500">{currentInput.study_hours}h</strong> → New: <strong className="text-emerald-500">{simStudy}h</strong>
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="12"
              step="0.5"
              value={simStudy}
              onChange={e => setSimStudy(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>

          {/* 5. Physical Activity */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <span>Physical Activity & Exercise</span>
              <span className="font-mono">
                Current: <strong className="text-slate-500">{currentInput.physical_activity}h</strong> → New: <strong className="text-purple-500">{simActivity}h</strong>
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="4"
              step="0.2"
              value={simActivity}
              onChange={e => setSimActivity(Number(e.target.value))}
              className="w-full accent-purple-500 cursor-pointer"
            />
          </div>
        </div>

        {/* Visual Domain Comparison Bars */}
        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Sub-Domain Comparison (Before vs. After Simulation)
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Gaming Risk comparison */}
            <div className="p-3 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 space-y-2 text-xs">
              <div className="flex justify-between text-slate-700 dark:text-slate-300 font-medium">
                <span>Gaming Habit Risk:</span>
                <span className="font-mono">{currentResult.gaming_risk}% → <strong className="text-cyan-500">{simulatedResult.gaming_risk}%</strong></span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div className="bg-cyan-500 h-full rounded-full transition-all duration-300" style={{ width: `${simulatedResult.gaming_risk}%` }} />
              </div>
            </div>

            {/* Screen Risk comparison */}
            <div className="p-3 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 space-y-2 text-xs">
              <div className="flex justify-between text-slate-700 dark:text-slate-300 font-medium">
                <span>Screen-Time Risk:</span>
                <span className="font-mono">{currentResult.screen_risk}% → <strong className="text-indigo-500">{simulatedResult.screen_risk}%</strong></span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div className="bg-indigo-500 h-full rounded-full transition-all duration-300" style={{ width: `${simulatedResult.screen_risk}%` }} />
              </div>
            </div>

            {/* Sleep Impact comparison */}
            <div className="p-3 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 space-y-2 text-xs">
              <div className="flex justify-between text-slate-700 dark:text-slate-300 font-medium">
                <span>Sleep Impact:</span>
                <span className="font-mono">{currentResult.sleep_impact}% → <strong className="text-amber-500">{simulatedResult.sleep_impact}%</strong></span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div className="bg-amber-500 h-full rounded-full transition-all duration-300" style={{ width: `${simulatedResult.sleep_impact}%` }} />
              </div>
            </div>

            {/* Study Impact comparison */}
            <div className="p-3 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 space-y-2 text-xs">
              <div className="flex justify-between text-slate-700 dark:text-slate-300 font-medium">
                <span>Study / Work Impact:</span>
                <span className="font-mono">{currentResult.study_impact}% → <strong className="text-emerald-500">{simulatedResult.study_impact}%</strong></span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full transition-all duration-300" style={{ width: `${simulatedResult.study_impact}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Simulator Disclaimer Box */}
      <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/50 dark:bg-amber-950/20 p-4 flex items-start gap-3 text-xs text-amber-900 dark:text-amber-300 leading-relaxed">
        <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
        <span>
          <strong>Model Simulation Disclaimer:</strong> This feature calculates projections based on our Random Forest regression weights and synthetic behavioral dataset. It represents a theoretical scenario and is not a guaranteed psychological or medical outcome.
        </span>
      </div>
    </div>
  );
};
