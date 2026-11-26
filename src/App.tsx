import React, { useState, useEffect } from 'react';
import { UserHabitInput, AnalysisResult, HistoryRecord } from './types';
import { DEFAULT_INPUT, runMLPrediction } from './mlEngine';
import { Header } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { AnalysisForm } from './components/AnalysisForm';
import { ResultView } from './components/ResultView';
import { WhatIfSimulator } from './components/WhatIfSimulator';
import { DashboardView } from './components/DashboardView';
import { HistoryView } from './components/HistoryView';
import { WeeklyTracker } from './components/WeeklyTracker';
import { GamificationView } from './components/GamificationView';
import { ModelComparisonView } from './components/ModelComparisonView';
import { AboutView } from './components/AboutView';
import { OfflineIndicator } from './components/OfflineIndicator';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [isDark, setIsDark] = useState<boolean>(true);

  // User input & prediction state
  const [currentInput, setCurrentInput] = useState<UserHabitInput>(DEFAULT_INPUT);
  const [currentResult, setCurrentResult] = useState<AnalysisResult>(() => runMLPrediction(DEFAULT_INPUT));

  // Historical assessment entries
  const [history, setHistory] = useState<HistoryRecord[]>(() => {
    const saved = localStorage.getItem('g_habit_history');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // Fallback to initial seeds
      }
    }
    return [
      {
        ...DEFAULT_INPUT,
        id: 5,
        timestamp: '2026-10-06 14:30',
        gaming_hours: 2.0,
        total_screen_time: 6.5,
        sleep_hours: 8.0,
        study_hours: 6.0,
        risk_score: 22,
        risk_level: 'Low Risk',
        confidence: 0.94,
        gaming_risk: 24,
        screen_risk: 32,
        sleep_impact: 18,
        study_impact: 12,
        lifestyle_impact: 16,
        recommendations: ['Your digital habits, sleep hygiene, and daily routines reflect a balanced lifestyle.']
      },
      {
        ...DEFAULT_INPUT,
        id: 4,
        timestamp: '2026-10-04 18:15',
        gaming_hours: 2.5,
        total_screen_time: 7.0,
        sleep_hours: 7.5,
        study_hours: 5.5,
        risk_score: 28,
        risk_level: 'Low Risk',
        confidence: 0.91,
        gaming_risk: 30,
        screen_risk: 38,
        sleep_impact: 22,
        study_impact: 18,
        lifestyle_impact: 22,
        recommendations: ['Maintain structured gaming sessions by setting a timer before starting a multiplayer match.']
      },
      {
        ...DEFAULT_INPUT,
        id: 3,
        timestamp: '2026-09-30 20:45',
        gaming_hours: 4.0,
        total_screen_time: 8.5,
        sleep_hours: 6.8,
        study_hours: 4.5,
        risk_score: 47,
        risk_level: 'Moderate Risk',
        confidence: 0.84,
        gaming_risk: 52,
        screen_risk: 54,
        sleep_impact: 42,
        study_impact: 38,
        lifestyle_impact: 40,
        recommendations: [
          'Maintain structured gaming sessions by setting a timer before starting a match.',
          'Consider establishing a 45-minute screen-free wind-down routine before sleep.'
        ]
      },
      {
        ...DEFAULT_INPUT,
        id: 2,
        timestamp: '2026-09-27 22:10',
        gaming_hours: 5.0,
        total_screen_time: 9.5,
        sleep_hours: 6.0,
        study_hours: 3.5,
        risk_score: 58,
        risk_level: 'Moderate Risk',
        confidence: 0.82,
        gaming_risk: 65,
        screen_risk: 62,
        sleep_impact: 55,
        study_impact: 50,
        lifestyle_impact: 48,
        recommendations: [
          'Your daily gaming duration is relatively high. Consider taking a 10-minute break every 50 minutes.',
          'Gaming appears to compete with academic responsibilities. Prioritize core work first.'
        ]
      },
      {
        ...DEFAULT_INPUT,
        id: 1,
        timestamp: '2026-09-23 23:40',
        gaming_hours: 6.5,
        total_screen_time: 11.5,
        sleep_hours: 5.5,
        study_hours: 2.5,
        risk_score: 76,
        risk_level: 'High Risk',
        confidence: 0.88,
        gaming_risk: 82,
        screen_risk: 75,
        sleep_impact: 68,
        study_impact: 65,
        lifestyle_impact: 62,
        recommendations: [
          'Your daily gaming duration is relatively high. Consider setting an intentional gaming window.',
          'Using screens in bed disrupts melatonin onset. Establish a screen-free buffer before sleeping.',
          'Apply the Focus First protocol: finish key academic goals before unlocking leisure gaming.'
        ]
      }
    ];
  });

  // Sync theme
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
    }
  }, [isDark]);

  // Sync history to localStorage
  useEffect(() => {
    localStorage.setItem('g_habit_history', JSON.stringify(history));
  }, [history]);

  const toggleTheme = () => {
    setIsDark(prev => !prev);
  };

  const handleFormSubmit = (data: UserHabitInput) => {
    setCurrentInput(data);
    const result = runMLPrediction(data);
    setCurrentResult(result);

    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newRecord: HistoryRecord = {
      ...data,
      ...result,
      id: Date.now(),
      timestamp: formattedDate
    };

    setHistory(prev => [newRecord, ...prev]);
    setCurrentTab('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteRecord = (id: number) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors flex flex-col font-sans">
      {/* Top Bar adhering to Top Bar Contract */}
      <Header
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        isDark={isDark}
        toggleTheme={toggleTheme}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {currentTab === 'home' && (
          <LandingPage
            onStartAnalysis={() => {
              setCurrentTab('analyze');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onExploreSimulator={() => {
              setCurrentTab('simulator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onViewAbout={() => {
              setCurrentTab('about');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentTab === 'analyze' && (
          <AnalysisForm
            initialData={currentInput}
            onSubmit={handleFormSubmit}
          />
        )}

        {currentTab === 'result' && (
          <ResultView
            result={currentResult}
            onOpenSimulator={() => {
              setCurrentTab('simulator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onRetake={() => {
              setCurrentTab('analyze');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentTab === 'simulator' && (
          <WhatIfSimulator currentInput={currentInput} />
        )}

        {currentTab === 'dashboard' && (
          <DashboardView
            currentResult={currentResult}
            history={history}
          />
        )}

        {currentTab === 'weekly' && (
          <WeeklyTracker />
        )}

        {currentTab === 'gamification' && (
          <GamificationView />
        )}

        {currentTab === 'history' && (
          <HistoryView
            history={history}
            onDeleteRecord={handleDeleteRecord}
            onClearHistory={handleClearHistory}
          />
        )}

        {currentTab === 'models' && (
          <ModelComparisonView />
        )}

        {currentTab === 'about' && (
          <AboutView />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            Gaming Habit & Screen-Time Analyzer · Educational AI Research Platform
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Random Forest Model</span>
            <span aria-hidden="true">·</span>
            <span>SQLite Database</span>
            <span aria-hidden="true">·</span>
            <span className="text-amber-500 font-medium">Educational Behavioral Project</span>
          </div>
        </div>
      </footer>

      <OfflineIndicator />
    </div>
  );
}
