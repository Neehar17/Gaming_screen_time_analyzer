import React, { useState } from 'react';
import { PRECOMPUTED_METRICS } from '../mlEngine';
import { 
  Cpu, 
  CheckCircle2, 
  BarChart, 
  Table, 
  Award, 
  Sparkles, 
  Layers 
} from 'lucide-react';

export const ModelComparisonView: React.FC = () => {
  const [selectedModel, setSelectedModel] = useState<string>('Random Forest');
  const metrics = PRECOMPUTED_METRICS;

  const modelNames = ['Random Forest', 'Decision Tree', 'Logistic Regression'];

  // Top features sorted
  const sortedFeatures = Object.entries(metrics.feature_importance)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10);

  return (
    <div className="max-w-6xl mx-auto pb-16 space-y-8">
      {/* Title */}
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-xs font-mono text-indigo-600 dark:text-cyan-400 font-semibold">
          <Cpu className="h-4 w-4" />
          <span>Scikit-Learn Machine Learning Pipeline</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Model Evaluation & Comparative Analysis
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Trained on 1,200 behavioral records (80% train / 20% test split). Benchmarking Random Forest against Decision Tree and Logistic Regression.
        </p>
      </div>

      {/* Model Benchmark Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {modelNames.map((name) => {
          const modelData = metrics.models[name];
          const isBest = name === metrics.best_model;
          const isSelected = selectedModel === name;

          return (
            <button
              key={name}
              onClick={() => setSelectedModel(name)}
              className={`rounded-2xl border p-5 text-left transition-all cursor-pointer relative ${
                isSelected
                  ? 'border-indigo-600 ring-2 ring-indigo-600/20 bg-white dark:bg-slate-900 shadow-md'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              {isBest && (
                <div className="absolute top-4 right-4 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                  <Award className="h-3 w-3" />
                  Best Model
                </div>
              )}

              <div className="text-xs uppercase tracking-wider font-semibold text-slate-400">
                Classification Model
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                {name}
              </h3>

              <div className="mt-4 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Accuracy:</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">
                    {(modelData.accuracy * 100).toFixed(2)}%
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Precision (weighted):</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">
                    {(modelData.precision * 100).toFixed(2)}%
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Recall:</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">
                    {(modelData.recall * 100).toFixed(2)}%
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">F1-Score:</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">
                    {(modelData.f1_score * 100).toFixed(2)}%
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Model Deep Dive: Confusion Matrix & Classification Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Confusion Matrix */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Table className="h-4 w-4 text-indigo-500" />
              Confusion Matrix ({selectedModel})
            </div>
            <span className="text-[11px] text-slate-400">N = 240 Test Samples</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-center text-xs">
              <thead>
                <tr className="text-slate-400 text-[10px] uppercase">
                  <th className="p-2 text-left">Actual \ Predicted</th>
                  <th className="p-2">Low Risk</th>
                  <th className="p-2">Moderate Risk</th>
                  <th className="p-2">High Risk</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono">
                {metrics.models[selectedModel].confusion_matrix.map((row, rIdx) => (
                  <tr key={rIdx}>
                    <td className="p-2.5 font-sans font-semibold text-slate-700 dark:text-slate-300 text-left">
                      {rIdx === 0 ? 'Low Risk' : rIdx === 1 ? 'Moderate Risk' : 'High Risk'}
                    </td>
                    {row.map((val, cIdx) => {
                      const isDiagonal = rIdx === cIdx;
                      return (
                        <td 
                          key={cIdx} 
                          className={`p-2.5 font-bold ${
                            isDiagonal 
                              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400' 
                              : val > 0 ? 'bg-rose-50 dark:bg-rose-950/30 text-rose-500' : 'text-slate-400'
                          }`}
                        >
                          {val}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
            Diagonal cells represent true positives correctly categorized by the classifier on held-out test data.
          </p>
        </div>

        {/* Top 10 Feature Importances (Random Forest) */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BarChart className="h-4 w-4 text-cyan-500" />
              Top 10 Feature Importances (Random Forest)
            </div>
            <span className="text-[11px] text-slate-400">Gini Impurity</span>
          </div>

          <div className="space-y-2.5">
            {sortedFeatures.map(([feat, imp]) => {
              const pct = (imp / sortedFeatures[0][1]) * 100;
              const formattedName = feat.replace(/_/g, ' ');
              return (
                <div key={feat} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-700 dark:text-slate-300 capitalize font-medium">
                      {formattedName}
                    </span>
                    <span className="font-mono text-slate-500 text-[11px]">
                      {(imp * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-indigo-600 dark:bg-cyan-400 h-full rounded-full transition-all duration-500" 
                      style={{ width: `${pct}%` }} 
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2 text-[11px] text-slate-500 dark:text-slate-400">
            Notice how <strong>difficulty stopping</strong> and <strong>study interference</strong> rank almost as high as pure <strong>gaming hours</strong>, confirming our multi-factor hypothesis!
          </div>
        </div>
      </div>
    </div>
  );
};
