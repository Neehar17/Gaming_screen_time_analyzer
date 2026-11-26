import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Layers, 
  Database, 
  Cpu, 
  Code, 
  FileText, 
  Terminal, 
  CheckCircle2, 
  BookOpen, 
  Workflow, 
  Copy, 
  Check 
} from 'lucide-react';

export const AboutView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'diagrams' | 'code'>('overview');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto pb-16 space-y-8">
      {/* Title */}
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          About & Project Documentation
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Academic documentation, system diagrams, and codebase architecture for the College Mini-Project.
        </p>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-lg w-fit border border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
            activeTab === 'overview'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Project Overview
        </button>
        <button
          onClick={() => setActiveTab('diagrams')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
            activeTab === 'diagrams'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          System Diagrams & UML
        </button>
        <button
          onClick={() => setActiveTab('code')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
            activeTab === 'code'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Python & Run Commands
        </button>
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Prominent Educational Disclaimer */}
          <div className="rounded-xl border border-amber-300 dark:border-amber-900/80 bg-amber-50/70 dark:bg-amber-950/30 p-5 flex items-start gap-3.5 text-amber-900 dark:text-amber-200">
            <ShieldAlert className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="font-bold text-sm">Important Research & Educational Disclaimer</h4>
              <p className="text-xs leading-relaxed">
                “This application is an educational project for behavioral analysis and awareness. It is not a medical diagnostic tool and should not be used as a substitute for professional advice.”
                No medical diagnoses, clinical labeling, or pharmacological advice are provided.
              </p>
            </div>
          </div>

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
              <div className="text-xs font-mono font-semibold text-rose-500 uppercase tracking-wider">
                Problem Statement
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                The Nuance of Digital Overuse
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Gaming is a mainstream leisure, cognitive, and social activity. However, when paired with high overall screen exposure, bedtime device scrolling, sleep disruption, and academic displacement, it can foster behavioral strain. Traditional binary metrics fail by treating high play duration alone as problematic.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
              <div className="text-xs font-mono font-semibold text-indigo-500 uppercase tracking-wider">
                Proposed Solution
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Multi-Factor AI Assessment
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Our application integrates 24 behavioral metrics into a machine learning pipeline (Random Forest Classifier). It synthesizes loss-of-control indicators, bedtime phone habits, and sleep debt alongside duration to calculate an objective 0–100 Digital Habit Risk Score with personalized insights.
              </p>
            </div>
          </div>

          {/* Technology Specifications */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Technical Architecture Stack
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">Frontend Presentation:</span>
                <p className="font-semibold text-slate-900 dark:text-white mt-1">
                  HTML5, CSS3, JavaScript, Chart.js, Lucide Icons
                </p>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">Backend Engine:</span>
                <p className="font-semibold text-slate-900 dark:text-white mt-1">
                  Python, Flask API, REST Endpoints
                </p>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">Machine Learning:</span>
                <p className="font-semibold text-slate-900 dark:text-white mt-1">
                  scikit-learn, Random Forest, Decision Tree, Logistic Regression
                </p>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">Database & Storage:</span>
                <p className="font-semibold text-slate-900 dark:text-white mt-1">
                  SQLite database (`database.db`), joblib persistence
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SYSTEM DIAGRAMS & UML */}
      {activeTab === 'diagrams' && (
        <div className="space-y-6">
          {/* 1. System Architecture */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
            <div className="text-xs font-mono font-bold text-indigo-500 uppercase">
              1. System Architecture Diagram
            </div>
            <div className="p-4 rounded-lg bg-slate-950 font-mono text-xs text-slate-300 overflow-x-auto leading-relaxed">
{`+-----------------------------------------------------------------------------------+
|                           CLIENT LAYER (Modern Web UI)                             |
|  - HTML5 / CSS3 / JavaScript / Responsive Layout                                   |
|  - Chart.js (5 Visualization Charts: Gaming vs Screen, Sleep, Study, Trends, Radar)|
|  - What-If Interactive Habit Simulation Engine                                     |
+-----------------------------------------------------------------------------------+
                                        |  REST HTTP / JSON (/predict, /save-analysis)
                                        v
+-----------------------------------------------------------------------------------+
|                        APPLICATION SERVER LAYER (Flask / Python)                  |
|  - Request Validation & Schema Verification (validate_inputs)                      |
|  - Preprocessing & Numerical Normalization                                        |
|  - Recommendation Generator & Behavioral Rule Engine                               |
+-----------------------------------------------------------------------------------+
                   |                                           |
                   v                                           v
+--------------------------------------+   +----------------------------------------+
|      MACHINE LEARNING PIPELINE       |   |       DATA PERSISTENCE LAYER           |
|  - Random Forest Classifier (Best)   |   |  - SQLite Database (database.db)       |
|  - Decision Tree Classifier          |   |  - Table: analyses (26 columns)        |
|  - Logistic Regression               |   |  - Dataset: data/gaming_habits.csv     |
|  - Model Metrics (model_metrics.json)|   |  - Model Artifacts (.pkl via joblib)   |
+--------------------------------------+   +----------------------------------------+`}
            </div>
          </div>

          {/* 2. Machine Learning Workflow */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
            <div className="text-xs font-mono font-bold text-cyan-500 uppercase">
              2. ML Workflow Pipeline
            </div>
            <div className="p-4 rounded-lg bg-slate-950 font-mono text-xs text-slate-300 overflow-x-auto leading-relaxed">
{`Synthetic Dataset (1,200 rows)
   │
   ▼
Feature Extraction (21 Behavioral Features)
   │
   ▼
80 / 20 Train-Test Stratified Split (960 train / 240 test)
   │
   ├──▶ Train Logistic Regression (Acc: 84.17%, F1: 84.28%)
   ├──▶ Train Decision Tree Classifier (Acc: 86.67%, F1: 86.72%)
   └──▶ Train Random Forest Classifier (Acc: 92.50%, F1: 92.52%) ──▶ [SELECTED BEST]
          │
          ▼
Compute Gini Feature Importance & Confusion Matrix
          │
          ▼
Save Models: random_forest.pkl, scaler.pkl, model_metrics.json`}
            </div>
          </div>

          {/* 3. Database Schema */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
            <div className="text-xs font-mono font-bold text-emerald-500 uppercase">
              3. SQLite Database Schema (analyses table)
            </div>
            <div className="p-4 rounded-lg bg-slate-950 font-mono text-xs text-slate-300 overflow-x-auto leading-relaxed">
{`CREATE TABLE analyses (
    id                     INTEGER PRIMARY KEY AUTOINCREMENT,
    timestamp              TEXT NOT NULL,
    age                    INTEGER NOT NULL,
    gaming_hours           REAL NOT NULL,
    gaming_sessions        INTEGER NOT NULL,
    gaming_days            INTEGER NOT NULL,
    gaming_before_sleep    INTEGER NOT NULL,
    difficulty_stopping    INTEGER NOT NULL,
    failed_to_reduce       INTEGER NOT NULL,
    gaming_affects_study   INTEGER NOT NULL,
    screen_time            REAL NOT NULL,
    non_gaming_screen_time REAL NOT NULL,
    smartphone_hours       REAL NOT NULL,
    sleep_hours            REAL NOT NULL,
    device_in_bed          INTEGER NOT NULL,
    sleep_quality          INTEGER NOT NULL,
    study_hours            REAL NOT NULL,
    study_interference     INTEGER NOT NULL,
    physical_activity      REAL NOT NULL,
    exercise_frequency     INTEGER NOT NULL,
    stress_level           INTEGER NOT NULL,
    mood                   INTEGER NOT NULL,
    daytime_tiredness      INTEGER NOT NULL,
    risk_score             INTEGER NOT NULL,
    risk_level             TEXT NOT NULL,
    prediction_confidence  REAL NOT NULL
);`}
            </div>
          </div>

          {/* 4. Use Case & Flowchart */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
            <div className="text-xs font-mono font-bold text-purple-500 uppercase">
              4. System Flowchart (Assessment & What-If Life Cycle)
            </div>
            <div className="p-4 rounded-lg bg-slate-950 font-mono text-xs text-slate-300 overflow-x-auto leading-relaxed">
{`[User opens app] ──▶ [Fills 24-Input Behavioral Assessment]
                            │
                            ▼
                     [Client Validation]
                     (Checks total day budget <= 24 hrs, gaming <= screen time)
                            │  Passes?
                      Yes   ▼
             [POST /predict or POST /save-analysis]
                            │
                            ▼
             [ML Model Evaluates 21 Input Features]
                            │
                            ▼
             [Computes Risk Level, Digital Habit Score (0-100), Sub-Indices]
                            │
                            ├──▶ [Display Result Dashboard with Circular Gauge]
                            ├──▶ [Persist snapshot into SQLite database]
                            └──▶ [User tests "What If?" AI Simulator sliders]
                                   │
                                   ▼
                            [Real-time ML Re-prediction & Delta Improvement Output]`}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: CODE & RUN COMMANDS */}
      {activeTab === 'code' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Terminal className="h-4 w-4 text-indigo-500" />
              How to Run the Python Project Locally
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <span className="text-slate-500 font-medium">1. Create virtual environment and install dependencies:</span>
                <div className="mt-1 p-3 rounded-lg bg-slate-950 font-mono text-slate-200 flex items-center justify-between">
                  <span>python -m venv venv && source venv/bin/activate && pip install -r requirements.txt</span>
                  <button
                    onClick={() => copyToClipboard('python -m venv venv && source venv/bin/activate && pip install -r requirements.txt', 'c1')}
                    className="p-1 text-slate-400 hover:text-white"
                  >
                    {copiedKey === 'c1' ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div>
                <span className="text-slate-500 font-medium">2. Train the Machine Learning models (Random Forest, Decision Tree, Logistic Regression):</span>
                <div className="mt-1 p-3 rounded-lg bg-slate-950 font-mono text-slate-200 flex items-center justify-between">
                  <span>python model/train_model.py</span>
                  <button
                    onClick={() => copyToClipboard('python model/train_model.py', 'c2')}
                    className="p-1 text-slate-400 hover:text-white"
                  >
                    {copiedKey === 'c2' ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div>
                <span className="text-slate-500 font-medium">3. Launch Flask Web Application:</span>
                <div className="mt-1 p-3 rounded-lg bg-slate-950 font-mono text-slate-200 flex items-center justify-between">
                  <span>python app.py</span>
                  <button
                    onClick={() => copyToClipboard('python app.py', 'c3')}
                    className="p-1 text-slate-400 hover:text-white"
                  >
                    {copiedKey === 'c3' ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Project Structure Breakdown */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FileText className="h-4 w-4 text-cyan-500" />
              Project File Structure
            </h3>
            <div className="p-4 rounded-lg bg-slate-950 font-mono text-xs text-slate-300 leading-relaxed overflow-x-auto">
{`gaming-habit-analyzer/
│
├── app.py                      # Flask REST application & routing
├── requirements.txt            # Python dependencies (scikit-learn, flask, etc.)
├── README.md                   # Comprehensive academic project documentation
│
├── data/
│   ├── generate_dataset.py     # 1,200 synthetic sample generator
│   └── gaming_habits.csv       # Synthetic training dataset
│
├── model/
│   ├── train_model.py          # ML trainer comparing 3 algorithms
│   ├── random_forest.pkl       # Serialized best model weights
│   ├── scaler.pkl              # Scaler parameters
│   └── model_metrics.json      # Pre-evaluated accuracy, F1, confusion matrices
│
├── database/
│   ├── database.db             # SQLite database file
│   ├── schema.sql              # SQL DDL table schema
│   └── init_db.py              # Auto-seeder script
│
├── templates/
│   ├── base.html               # Jinja2 layout base
│   ├── index.html              # Landing page
│   ├── analyze.html            # 24-input assessment form
│   ├── dashboard.html          # Chart.js analytics dashboard
│   ├── history.html            # SQLite past records table
│   ├── about.html              # Project documentation
│   └── result.html             # Gauge score and insights
│
├── static/
│   ├── css/style.css           # Modern theme styling
│   └── js/script.js            # Client-side scripts & Chart.js logic
│
└── notebooks/
    └── model_analysis.ipynb    # Jupyter EDA & model experimentation`}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
