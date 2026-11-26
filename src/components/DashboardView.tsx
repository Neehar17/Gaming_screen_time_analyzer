import React, { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';
import { AnalysisResult, HistoryRecord } from '../types';
import { 
  BarChart3, 
  Gamepad2, 
  Monitor, 
  Moon, 
  BookOpen, 
  Activity, 
  TrendingUp, 
  Calendar 
} from 'lucide-react';

Chart.register(...registerables);

interface DashboardViewProps {
  currentResult: AnalysisResult;
  history: HistoryRecord[];
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  currentResult,
  history
}) => {
  const chart1Ref = useRef<HTMLCanvasElement | null>(null);
  const chart2Ref = useRef<HTMLCanvasElement | null>(null);
  const chart3Ref = useRef<HTMLCanvasElement | null>(null);
  const chart4Ref = useRef<HTMLCanvasElement | null>(null);
  const chart5Ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const instances: Chart[] = [];

    // Chart 1: Gaming Hours vs Screen Time
    if (chart1Ref.current) {
      const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      const gamingData = [2.5, 3.0, 2.0, 3.5, 4.5, 6.0, 5.0];
      const otherScreen = [4.5, 4.0, 5.0, 4.5, 4.0, 3.5, 3.0];

      instances.push(
        new Chart(chart1Ref.current, {
          type: 'bar',
          data: {
            labels,
            datasets: [
              {
                label: 'Gaming Hours',
                data: gamingData,
                backgroundColor: '#6366f1',
                borderRadius: 4
              },
              {
                label: 'Other Screen Time',
                data: otherScreen,
                backgroundColor: '#06b6d4',
                borderRadius: 4
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              x: { stacked: true, grid: { display: false } },
              y: { stacked: true, grid: { color: 'rgba(150, 150, 150, 0.1)' } }
            },
            plugins: { legend: { position: 'top', labels: { boxWidth: 12 } } }
          }
        })
      );
    }

    // Chart 2: Sleep vs Gaming Correlation
    if (chart2Ref.current) {
      instances.push(
        new Chart(chart2Ref.current, {
          type: 'line',
          data: {
            labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'],
            datasets: [
              {
                label: 'Sleep Hours',
                data: [7.8, 7.5, 6.5, 6.0, 5.5, 6.5, 7.2],
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                tension: 0.35,
                fill: true
              },
              {
                label: 'Gaming Hours',
                data: [2.0, 2.5, 3.5, 4.5, 5.5, 4.8, 3.0],
                borderColor: '#f43f5e',
                backgroundColor: 'rgba(244, 63, 94, 0.05)',
                tension: 0.35,
                fill: false
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              x: { grid: { display: false } },
              y: { grid: { color: 'rgba(150, 150, 150, 0.1)' } }
            },
            plugins: { legend: { position: 'top', labels: { boxWidth: 12 } } }
          }
        })
      );
    }

    // Chart 3: Study Hours vs Gaming
    if (chart3Ref.current) {
      instances.push(
        new Chart(chart3Ref.current, {
          type: 'bar',
          data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [
              {
                label: 'Study Hours',
                data: [28, 24, 21, 32],
                backgroundColor: '#8b5cf6',
                borderRadius: 4
              },
              {
                label: 'Gaming Hours',
                data: [16, 21, 26, 14],
                backgroundColor: '#f59e0b',
                borderRadius: 4
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              x: { grid: { display: false } },
              y: { grid: { color: 'rgba(150, 150, 150, 0.1)' } }
            },
            plugins: { legend: { position: 'top', labels: { boxWidth: 12 } } }
          }
        })
      );
    }

    // Chart 4: Risk Score Trend (Historical Progression)
    if (chart4Ref.current) {
      const reversedHistory = [...history].reverse();
      const labels = reversedHistory.length > 0
        ? reversedHistory.map((h, i) => `Entry ${i + 1}`)
        : ['Baseline', 'Session 2', 'Session 3', 'Session 4', 'Current'];
      
      const scoreData = reversedHistory.length > 0
        ? reversedHistory.map(h => h.risk_score)
        : [76, 58, 47, 28, currentResult.risk_score];

      instances.push(
        new Chart(chart4Ref.current, {
          type: 'line',
          data: {
            labels,
            datasets: [
              {
                label: 'Digital Habit Risk Score (0–100)',
                data: scoreData,
                borderColor: '#06b6d4',
                backgroundColor: 'rgba(6, 182, 212, 0.15)',
                tension: 0.4,
                fill: true,
                pointRadius: 4,
                pointBackgroundColor: '#06b6d4'
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              y: { min: 0, max: 100, grid: { color: 'rgba(150, 150, 150, 0.1)' } },
              x: { grid: { display: false } }
            },
            plugins: { legend: { position: 'top', labels: { boxWidth: 12 } } }
          }
        })
      );
    }

    // Chart 5: Weekly Gaming Pattern (Radar)
    if (chart5Ref.current) {
      instances.push(
        new Chart(chart5Ref.current, {
          type: 'radar',
          data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [
              {
                label: 'Observed Daily Gaming (hrs)',
                data: [2.5, 3.0, 2.0, 3.5, 4.5, 6.0, 5.0],
                borderColor: '#6366f1',
                backgroundColor: 'rgba(99, 102, 241, 0.25)',
                borderWidth: 2,
                pointRadius: 3
              },
              {
                label: 'Balanced Healthy Baseline',
                data: [2.0, 2.0, 2.0, 2.0, 2.5, 3.0, 3.0],
                borderColor: '#10b981',
                borderDash: [4, 4],
                fill: false,
                borderWidth: 1.5,
                pointRadius: 2
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              r: {
                grid: { color: 'rgba(150, 150, 150, 0.15)' },
                angleLines: { color: 'rgba(150, 150, 150, 0.15)' },
                pointLabels: { font: { size: 11 } }
              }
            },
            plugins: { legend: { position: 'top', labels: { boxWidth: 12 } } }
          }
        })
      );
    }

    return () => {
      instances.forEach(chart => chart.destroy());
    };
  }, [currentResult, history]);

  // Status color mapper
  const getBadgeClass = (level: string) => {
    switch (level) {
      case 'Low Risk': return 'text-emerald-500 font-bold';
      case 'Moderate Risk': return 'text-amber-500 font-bold';
      case 'High Risk': default: return 'text-rose-500 font-bold';
    }
  };

  return (
    <div className="max-w-7xl mx-auto pb-16 space-y-8">
      {/* Welcome Title */}
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Your Digital Habit Dashboard
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Aggregated behavioral visualizations, multi-day screen trade-offs, and risk trajectories.
        </p>
      </div>

      {/* Six Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {/* 1. Risk Level */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-slate-400">
            Current Risk
          </div>
          <div className={`text-sm sm:text-base ${getBadgeClass(currentResult.risk_level)} truncate`}>
            {currentResult.risk_level}
          </div>
          <div className="text-[10px] text-slate-400">Latest Assessment</div>
        </div>

        {/* 2. Digital Habit Score */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-slate-400">
            Habit Score
          </div>
          <div className="text-2xl font-black font-mono text-slate-900 dark:text-white">
            {currentResult.risk_score}
            <span className="text-xs text-slate-400 font-sans">/100</span>
          </div>
          <div className="text-[10px] text-slate-400">Target &le; 30 (Balanced)</div>
        </div>

        {/* 3. Gaming Hours */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-slate-400">
            Gaming Hours
          </div>
          <div className="text-2xl font-black font-mono text-indigo-600 dark:text-indigo-400">
            3.5 <span className="text-xs font-sans text-slate-400">h/day</span>
          </div>
          <div className="text-[10px] text-slate-400">Habit risk: {currentResult.gaming_risk}%</div>
        </div>

        {/* 4. Screen Time */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-slate-400">
            Screen Time
          </div>
          <div className="text-2xl font-black font-mono text-cyan-600 dark:text-cyan-400">
            8.0 <span className="text-xs font-sans text-slate-400">h/day</span>
          </div>
          <div className="text-[10px] text-slate-400">Screen risk: {currentResult.screen_risk}%</div>
        </div>

        {/* 5. Sleep Hours */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-slate-400">
            Sleep Hours
          </div>
          <div className="text-2xl font-black font-mono text-amber-600 dark:text-amber-400">
            6.5 <span className="text-xs font-sans text-slate-400">h/night</span>
          </div>
          <div className="text-[10px] text-slate-400">Sleep impact: {currentResult.sleep_impact}%</div>
        </div>

        {/* 6. Study Hours */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="text-[11px] uppercase tracking-wider font-semibold text-slate-400">
            Study Hours
          </div>
          <div className="text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400">
            4.0 <span className="text-xs font-sans text-slate-400">h/day</span>
          </div>
          <div className="text-[10px] text-slate-400">Study impact: {currentResult.study_impact}%</div>
        </div>
      </div>

      {/* Five Interactive Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Gaming vs Screen Time */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <BarChart3 className="h-4 w-4 text-indigo-500" />
              1. Gaming Hours vs Total Screen Time
            </div>
            <span className="text-[11px] text-slate-400">Stacked Daily View</span>
          </div>
          <div className="h-64">
            <canvas ref={chart1Ref} />
          </div>
        </div>

        {/* Chart 2: Sleep vs Gaming Correlation */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <Moon className="h-4 w-4 text-emerald-500" />
              2. Sleep Duration vs Gaming Playtime
            </div>
            <span className="text-[11px] text-slate-400">Inverse Correlation</span>
          </div>
          <div className="h-64">
            <canvas ref={chart2Ref} />
          </div>
        </div>

        {/* Chart 3: Study Hours vs Gaming */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <BookOpen className="h-4 w-4 text-purple-500" />
              3. Study Hours vs Gaming Hours
            </div>
            <span className="text-[11px] text-slate-400">Weekly Aggregates</span>
          </div>
          <div className="h-64">
            <canvas ref={chart3Ref} />
          </div>
        </div>

        {/* Chart 4: Risk Score Trend */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <TrendingUp className="h-4 w-4 text-cyan-500" />
              4. Digital Habit Risk Score Trend
            </div>
            <span className="text-[11px] text-slate-400">Multi-Session History</span>
          </div>
          <div className="h-64">
            <canvas ref={chart4Ref} />
          </div>
        </div>
      </div>

      {/* Chart 5: Weekly Radar Pattern */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <Calendar className="h-4 w-4 text-indigo-500" />
            5. Weekly Gaming Distribution (Mon–Sun Pattern)
          </div>
          <span className="text-[11px] text-slate-400">Radar Distribution vs Healthy Benchmark</span>
        </div>
        <div className="h-72">
          <canvas ref={chart5Ref} />
        </div>
      </div>
    </div>
  );
};
