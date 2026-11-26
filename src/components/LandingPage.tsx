import React from 'react';
import { 
  Gamepad2, 
  Smartphone, 
  Laptop, 
  Moon, 
  BookOpen, 
  Activity, 
  Cpu, 
  ArrowRight, 
  ShieldCheck, 
  Sliders, 
  BarChart3, 
  Sparkles 
} from 'lucide-react';

interface LandingPageProps {
  onStartAnalysis: () => void;
  onExploreSimulator: () => void;
  onViewAbout: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onStartAnalysis,
  onExploreSimulator,
  onViewAbout
}) => {
  return (
    <div className="space-y-20 pb-16">
      {/* Hero Section */}
      <section className="relative pt-8 sm:pt-14 pb-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span className="text-indigo-600 dark:text-cyan-400 font-semibold">Educational AI Platform</span>
                <span aria-hidden="true">·</span>
                <span>Behavioral Modeling</span>
                <span aria-hidden="true">·</span>
                <span>Random Forest Classifier</span>
              </div>

              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
                Gaming Habit & <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-indigo-600 via-cyan-500 to-indigo-400 bg-clip-text text-transparent">
                  Screen-Time Analyzer
                </span>
              </h1>

              <p className="text-lg sm:text-xl font-medium text-cyan-600 dark:text-cyan-400">
                Understand your digital habits. Improve your balance.
              </p>

              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                An AI-powered platform that analyzes gaming, screen time, sleep, study, and lifestyle patterns 
                to provide a personalized digital habit assessment. Built to foster sustainable digital equilibrium through data science.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={onStartAnalysis}
                  className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all cursor-pointer"
                >
                  Analyze My Habits
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  onClick={onExploreSimulator}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all cursor-pointer"
                >
                  <Sliders className="h-4 w-4 text-cyan-500" />
                  Habit Simulator
                </button>

                <button
                  onClick={onViewAbout}
                  className="text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white px-3 py-2 transition-colors cursor-pointer"
                >
                  How It Works →
                </button>
              </div>

              {/* Research Callout / No Diagnosis Guarantee */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>
                  <strong>Educational Awareness System:</strong> Evaluates habit risk and balance indicators. Strictly not a clinical or medical diagnosis.
                </span>
              </div>
            </div>

            {/* Right Column: Custom Modern Graphic & Tech Illustration */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Glow backdrop */}
                <div className="absolute -inset-2 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-2xl opacity-20 blur-xl dark:opacity-30" />

                <div className="relative rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xl">
                  {/* Top card header */}
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2">
                      <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Multi-Factor AI Assessment Matrix
                      </span>
                    </div>
                    <span className="text-xs font-mono text-cyan-600 dark:text-cyan-400">
                      ML Confidence 92.5%
                    </span>
                  </div>

                  {/* Visual Node Diagram */}
                  <div className="py-6 grid grid-cols-3 gap-3">
                    <div className="p-3 rounded-xl border border-indigo-100 dark:border-indigo-950 bg-indigo-50/50 dark:bg-indigo-950/30 text-center space-y-1">
                      <Gamepad2 className="h-6 w-6 mx-auto text-indigo-600 dark:text-indigo-400" />
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Gaming</div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400">Play & Control</div>
                    </div>

                    <div className="p-3 rounded-xl border border-cyan-100 dark:border-cyan-950 bg-cyan-50/50 dark:bg-cyan-950/30 text-center space-y-1">
                      <Smartphone className="h-6 w-6 mx-auto text-cyan-600 dark:text-cyan-400" />
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Screen Time</div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400">Daily Exposure</div>
                    </div>

                    <div className="p-3 rounded-xl border border-purple-100 dark:border-purple-950 bg-purple-50/50 dark:bg-purple-950/30 text-center space-y-1">
                      <Laptop className="h-6 w-6 mx-auto text-purple-600 dark:text-purple-400" />
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Platforms</div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400">PC / Mobile / Console</div>
                    </div>

                    <div className="p-3 rounded-xl border border-amber-100 dark:border-amber-950 bg-amber-50/50 dark:bg-amber-950/30 text-center space-y-1">
                      <Moon className="h-6 w-6 mx-auto text-amber-500 dark:text-amber-400" />
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Sleep Hygiene</div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400">Bedtime Screens</div>
                    </div>

                    <div className="p-3 rounded-xl border border-emerald-100 dark:border-emerald-950 bg-emerald-50/50 dark:bg-emerald-950/30 text-center space-y-1">
                      <BookOpen className="h-6 w-6 mx-auto text-emerald-600 dark:text-emerald-400" />
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Academic</div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400">Study Interference</div>
                    </div>

                    <div className="p-3 rounded-xl border border-rose-100 dark:border-rose-950 bg-rose-50/50 dark:bg-rose-950/30 text-center space-y-1">
                      <Activity className="h-6 w-6 mx-auto text-rose-500 dark:text-rose-400" />
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Well-Being</div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400">Stress & Exercise</div>
                    </div>
                  </div>

                  {/* Central AI Processor Pill */}
                  <div className="mt-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="h-8 w-8 rounded-lg bg-indigo-600/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                        <Cpu className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                          Random Forest Engine
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          Multi-attribute non-linear risk synthesis
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
                        Score: 0–100
                      </div>
                      <div className="text-[10px] text-slate-400">3 Risk Tiers</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Core Architectural Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Why Multi-Factor Habit Analysis Matters
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Modern behavioral science confirms that playtime duration alone does not determine problematic habits. 
            Our model integrates psychological cues, loss of control, and secondary life trade-offs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
            <div className="h-10 w-10 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Sparkles className="h-5 w-5" />
            </div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              Loss of Control Indicators
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Weights difficulty stopping and unsuccessful reduction attempts above raw play hours, isolating genuine behavioral strain from passion.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
            <div className="h-10 w-10 rounded-lg bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 flex items-center justify-center">
              <Sliders className="h-5 w-5" />
            </div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              Interactive "What-If" Simulator
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Dynamically manipulate screen duration, sleep schedules, and study blocks to simulate real-time risk reduction and reward trajectories.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
            <div className="h-10 w-10 rounded-lg bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center">
              <BarChart3 className="h-5 w-5" />
            </div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              7-Day Balance & Trends
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Track daily metrics across Monday through Sunday with automatic weekly averages and non-punitive balance streaks.
            </p>
          </div>
        </div>
      </section>

      {/* How it Works Step Flow */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200 dark:border-slate-800 pt-16">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            How The Analysis Works
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Three simple phases from comprehensive assessment to actionable daily insights
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="relative p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40">
            <div className="text-xs font-mono font-bold text-indigo-600 dark:text-cyan-400 mb-2">Phase 01</div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">Multi-Domain Input</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Provide 24 validated data points covering daily gaming, device platforms, bedtime screen exposure, sleep duration, and study commitments.
            </p>
          </div>

          <div className="relative p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40">
            <div className="text-xs font-mono font-bold text-indigo-600 dark:text-cyan-400 mb-2">Phase 02</div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">ML Model Processing</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Random Forest classifier predicts risk category (Low, Moderate, High) and computes a granular 0–100 Digital Habit Risk Score with confidence.
            </p>
          </div>

          <div className="relative p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40">
            <div className="text-xs font-mono font-bold text-indigo-600 dark:text-cyan-400 mb-2">Phase 03</div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">Personalized Strategy</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Receive 4 granular sub-index scores (Gaming, Screen, Sleep, Study) and tailored lifestyle suggestions to restore balance.
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={onStartAnalysis}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-indigo-500 transition-all cursor-pointer"
          >
            Start Habit Assessment Now
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
