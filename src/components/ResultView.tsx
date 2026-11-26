import React from 'react';
import { AnalysisResult } from '../types';
import { 
  ShieldAlert, 
  ShieldCheck, 
  Shield, 
  Gamepad2, 
  Monitor, 
  Moon, 
  BookOpen, 
  Sparkles, 
  Sliders, 
  RotateCcw, 
  CheckCircle2,
  Info
} from 'lucide-react';

interface ResultViewProps {
  result: AnalysisResult;
  onOpenSimulator: () => void;
  onRetake: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({
  result,
  onOpenSimulator,
  onRetake
}) => {
  // Determine color theme based on risk level
  const getRiskColor = (level: string) => {
    switch (level) {
      case 'Low Risk':
        return {
          text: 'text-emerald-500',
          bg: 'bg-emerald-500/10',
          border: 'border-emerald-500/20',
          stroke: '#10b981',
          icon: ShieldCheck
        };
      case 'Moderate Risk':
        return {
          text: 'text-amber-500',
          bg: 'bg-amber-500/10',
          border: 'border-amber-500/20',
          stroke: '#f59e0b',
          icon: Shield
        };
      case 'High Risk':
      default:
        return {
          text: 'text-rose-500',
          bg: 'bg-rose-500/10',
          border: 'border-rose-500/20',
          stroke: '#f43f5e',
          icon: ShieldAlert
        };
    }
  };

  const riskMeta = getRiskColor(result.risk_level);
  const IconComponent = riskMeta.icon;

  // SVG Circular Gauge Math
  const radius = 68;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (result.risk_score / 100) * circumference;

  return (
    <div className="max-w-4xl mx-auto pb-16 space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
          <span>AI Behavioral Assessment</span>
          <span aria-hidden="true">·</span>
          <span>Scikit-Learn ML Model</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono">Confidence {(result.confidence * 100).toFixed(0)}%</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Your Digital Habit Analysis
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
          Multi-dimensional breakdown of gaming duration, loss of control indicators, device exposure, and daily recovery balance.
        </p>
      </div>

      {/* Main Overall Score Card */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          
          {/* Circular Gauge */}
          <div className="relative flex items-center justify-center">
            <svg className="w-44 h-44 transform -rotate-90">
              {/* Background Track */}
              <circle
                cx="88"
                cy="88"
                r={radius}
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                className="text-slate-100 dark:text-slate-800"
              />
              {/* Animated Progress Arc */}
              <circle
                cx="88"
                cy="88"
                r={radius}
                stroke={riskMeta.stroke}
                strokeWidth="12"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
                style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center text-center">
              <span className="text-4xl font-black font-mono tracking-tight text-slate-900 dark:text-white">
                {result.risk_score}
              </span>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                out of 100
              </span>
            </div>
          </div>

          {/* Risk Level & Prediction Confidence */}
          <div className="flex-1 space-y-4 text-center md:text-left">
            <div>
              <div className="text-xs uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400">
                Predicted Habit Risk
              </div>
              <div className="mt-1 flex items-center justify-center md:justify-start gap-2">
                <IconComponent className={`h-7 w-7 ${riskMeta.text}`} />
                <span className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${riskMeta.text}`}>
                  {result.risk_level.toUpperCase()}
                </span>
              </div>
            </div>

            <div className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {result.risk_level === 'Low Risk' && (
                <span>
                  Your profile displays strong self-regulation, healthy sleep consistency, and low interference with study or work goals.
                </span>
              )}
              {result.risk_level === 'Moderate Risk' && (
                <span>
                  Noticeable screen exposure and occasional sleep trade-offs are present. Implementing intentional boundaries will prevent habit strain.
                </span>
              )}
              {result.risk_level === 'High Risk' && (
                <span>
                  Significant markers of loss of control, study interference, and late-night device use detected. Structured adjustments recommended.
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1.5">
                <Info className="h-3.5 w-3.5 text-indigo-500" />
                <span>
                  Prediction Confidence: <strong className="font-mono text-slate-700 dark:text-slate-300">{(result.confidence * 100).toFixed(0)}%</strong>
                </span>
              </div>
              <span>·</span>
              <span className="text-slate-400">Model probability, not clinical certainty</span>
            </div>
          </div>
        </div>
      </div>

      {/* Four Sub-Scores Grid */}
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
          Domain Sub-Risk Breakdown
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* 1. Gaming Habit Risk */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                <Gamepad2 className="h-4 w-4 text-cyan-500" />
                <span>1. Gaming Habit</span>
              </div>
              <span className="font-mono font-bold text-sm text-slate-900 dark:text-white">
                {result.gaming_risk}%
              </span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-cyan-500 h-full rounded-full transition-all duration-700" 
                style={{ width: `${result.gaming_risk}%` }} 
              />
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Play duration, sessions & self-stopping control
            </p>
          </div>

          {/* 2. Screen-Time Risk */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                <Monitor className="h-4 w-4 text-indigo-500" />
                <span>2. Screen Time</span>
              </div>
              <span className="font-mono font-bold text-sm text-slate-900 dark:text-white">
                {result.screen_risk}%
              </span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-indigo-500 h-full rounded-full transition-all duration-700" 
                style={{ width: `${result.screen_risk}%` }} 
              />
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Total screen & smartphone exposure
            </p>
          </div>

          {/* 3. Sleep Impact */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                <Moon className="h-4 w-4 text-amber-500" />
                <span>3. Sleep Impact</span>
              </div>
              <span className="font-mono font-bold text-sm text-slate-900 dark:text-white">
                {result.sleep_impact}%
              </span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-amber-500 h-full rounded-full transition-all duration-700" 
                style={{ width: `${result.sleep_impact}%` }} 
              />
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Bedtime screen habits & sleep deficit
            </p>
          </div>

          {/* 4. Study Impact */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                <BookOpen className="h-4 w-4 text-emerald-500" />
                <span>4. Study Impact</span>
              </div>
              <span className="font-mono font-bold text-sm text-slate-900 dark:text-white">
                {result.study_impact}%
              </span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-emerald-500 h-full rounded-full transition-all duration-700" 
                style={{ width: `${result.study_impact}%` }} 
              />
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Academic & productivity interference
            </p>
          </div>

        </div>
      </div>

      {/* Personalized Insights & Recommendations */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800 font-bold text-sm text-slate-900 dark:text-white">
          <Sparkles className="h-4 w-4 text-indigo-500" />
          Personalized Behavioral Insights & Action Steps
        </div>

        <div className="space-y-3">
          {result.recommendations.map((rec, index) => (
            <div 
              key={index}
              className="flex items-start gap-3 p-3.5 rounded-lg border border-slate-100 dark:border-slate-800/80 bg-slate-50/60 dark:bg-slate-950/40 text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
            >
              <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
              <span>{rec}</span>
            </div>
          ))}
        </div>

        <div className="pt-2 text-xs text-slate-400">
          * Non-medical educational advice based on your self-reported inputs.
        </div>
      </div>

      {/* Action Buttons: Simulator & Retake */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          onClick={onRetake}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          Retake Assessment
        </button>

        <button
          onClick={onOpenSimulator}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-indigo-500 transition-all cursor-pointer"
        >
          <Sliders className="h-4 w-4 text-cyan-400" />
          Simulate Habit Changes in "What-If" AI
        </button>
      </div>
    </div>
  );
};
