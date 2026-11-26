import React, { useState } from 'react';
import { HistoryRecord } from '../types';
import { 
  Trash2, 
  Eye, 
  Calendar, 
  X, 
  AlertTriangle, 
  ShieldCheck, 
  ShieldAlert, 
  Shield 
} from 'lucide-react';

interface HistoryViewProps {
  history: HistoryRecord[];
  onDeleteRecord: (id: number) => void;
  onClearHistory: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  history,
  onDeleteRecord,
  onClearHistory
}) => {
  const [selectedRecord, setSelectedRecord] = useState<HistoryRecord | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState<boolean>(false);

  const getRiskBadge = (level: string) => {
    switch (level) {
      case 'Low Risk':
        return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
      case 'Moderate Risk':
        return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
      case 'High Risk':
      default:
        return 'text-rose-500 bg-rose-500/10 border-rose-500/20';
    }
  };

  return (
    <div className="max-w-6xl mx-auto pb-16 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Assessment History
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Track past behavioral assessments stored in your SQLite database.
          </p>
        </div>

        {history.length > 0 && (
          <button
            onClick={() => setShowClearConfirm(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-rose-200 dark:border-rose-900/60 bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 text-xs font-semibold hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors self-start sm:self-auto cursor-pointer"
          >
            <Trash2 className="h-4 w-4" />
            Clear All History
          </button>
        )}
      </div>

      {/* Confirmation Modal */}
      {showClearConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="max-w-md w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4 shadow-xl">
            <div className="flex items-center gap-3 text-rose-600 dark:text-rose-400 font-bold text-lg">
              <AlertTriangle className="h-6 w-6" />
              <span>Clear Assessment History?</span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Are you sure you want to delete all historical assessments? This will remove all logs from your session and SQLite database.
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onClearHistory();
                  setShowClearConfirm(false);
                }}
                className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold cursor-pointer"
              >
                Yes, Clear All
              </button>
            </div>
          </div>
        </div>
      )}

      {/* History Table */}
      {history.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-12 text-center space-y-3">
          <Calendar className="h-10 w-10 mx-auto text-slate-400" />
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            No Historical Assessments Recorded
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            Take your first assessment using the form to track your lifestyle and digital habit score over time.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/75 dark:bg-slate-950/50 text-[11px] uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400">
              <tr>
                <th className="py-3 px-4">Date & Time</th>
                <th className="py-3 px-4 text-right">Gaming (hrs)</th>
                <th className="py-3 px-4 text-right">Screen Time</th>
                <th className="py-3 px-4 text-right">Sleep</th>
                <th className="py-3 px-4 text-right">Study</th>
                <th className="py-3 px-4 text-right">Risk Score</th>
                <th className="py-3 px-4">Risk Level</th>
                <th className="py-3 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-mono">
              {history.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="py-3.5 px-4 font-sans text-slate-700 dark:text-slate-300 whitespace-nowrap">
                    {item.timestamp}
                  </td>
                  <td className="py-3.5 px-4 text-right text-indigo-600 dark:text-indigo-400">
                    {item.gaming_hours.toFixed(1)}h
                  </td>
                  <td className="py-3.5 px-4 text-right text-cyan-600 dark:text-cyan-400">
                    {item.total_screen_time.toFixed(1)}h
                  </td>
                  <td className="py-3.5 px-4 text-right text-amber-600 dark:text-amber-400">
                    {item.sleep_hours.toFixed(1)}h
                  </td>
                  <td className="py-3.5 px-4 text-right text-emerald-600 dark:text-emerald-400">
                    {item.study_hours.toFixed(1)}h
                  </td>
                  <td className="py-3.5 px-4 text-right font-bold text-slate-900 dark:text-white">
                    {item.risk_score}
                  </td>
                  <td className="py-3.5 px-4 font-sans">
                    <span className={`inline-block px-2 py-0.5 rounded text-[11px] font-semibold border ${getRiskBadge(item.risk_level)}`}>
                      {item.risk_level}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-sans text-center whitespace-nowrap">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => setSelectedRecord(item)}
                        className="p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                        title="View Detailed Snapshot"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => onDeleteRecord(item.id)}
                        className="p-1.5 rounded-md hover:bg-rose-50 dark:hover:bg-rose-950/40 text-slate-400 hover:text-rose-500 transition-colors cursor-pointer"
                        title="Delete Entry"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Detail Snapshot Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Assessment Snapshot (#{selectedRecord.id})
                </h3>
                <div className="text-xs text-slate-400">{selectedRecord.timestamp}</div>
              </div>
              <button
                onClick={() => setSelectedRecord(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Score Summary */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between">
              <div>
                <div className="text-xs text-slate-500">Digital Habit Score</div>
                <div className="text-2xl font-black font-mono text-slate-900 dark:text-white">
                  {selectedRecord.risk_score} <span className="text-xs font-sans text-slate-400">/ 100</span>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-md text-xs font-bold border ${getRiskBadge(selectedRecord.risk_level)}`}>
                {selectedRecord.risk_level}
              </span>
            </div>

            {/* Sub-Scores */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">Gaming Habit:</span>
                <div className="font-mono font-bold text-sm text-cyan-500">{selectedRecord.gaming_risk}%</div>
              </div>
              <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">Screen Time:</span>
                <div className="font-mono font-bold text-sm text-indigo-500">{selectedRecord.screen_risk}%</div>
              </div>
              <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">Sleep Impact:</span>
                <div className="font-mono font-bold text-sm text-amber-500">{selectedRecord.sleep_impact}%</div>
              </div>
              <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">Study Impact:</span>
                <div className="font-mono font-bold text-sm text-emerald-500">{selectedRecord.study_impact}%</div>
              </div>
            </div>

            {/* Input Snapshot Metrics */}
            <div className="space-y-2 text-xs">
              <div className="font-semibold text-slate-700 dark:text-slate-300">Recorded Input Details:</div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-slate-600 dark:text-slate-400 p-3 rounded-lg bg-slate-50 dark:bg-slate-950/60 font-mono">
                <div>Age: <span className="text-slate-900 dark:text-white">{selectedRecord.age}</span></div>
                <div>Platform: <span className="text-slate-900 dark:text-white">{selectedRecord.gaming_platform}</span></div>
                <div>Category: <span className="text-slate-900 dark:text-white">{selectedRecord.game_category}</span></div>
                <div>Sessions: <span className="text-slate-900 dark:text-white">{selectedRecord.gaming_sessions}/day</span></div>
                <div>Days/wk: <span className="text-slate-900 dark:text-white">{selectedRecord.gaming_days_per_week}</span></div>
                <div>Smartphone: <span className="text-slate-900 dark:text-white">{selectedRecord.smartphone_hours}h</span></div>
                <div>Stress: <span className="text-slate-900 dark:text-white">{selectedRecord.stress_level}/10</span></div>
                <div>Mood: <span className="text-slate-900 dark:text-white">{selectedRecord.mood}/5</span></div>
                <div>Exercise: <span className="text-slate-900 dark:text-white">{selectedRecord.physical_activity}h</span></div>
              </div>
            </div>

            {/* Recommendations */}
            <div className="space-y-2 text-xs">
              <div className="font-semibold text-slate-700 dark:text-slate-300">Recommendations Provided:</div>
              <ul className="space-y-1.5 text-slate-600 dark:text-slate-400">
                {selectedRecord.recommendations.map((rec, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-indigo-500">•</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 text-right">
              <button
                onClick={() => setSelectedRecord(null)}
                className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
