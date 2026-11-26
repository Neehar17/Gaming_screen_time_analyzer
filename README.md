# Gaming Habit & Screen-Time Analyzer
### An AI-Powered Web Application for Digital Habit Risk Analysis

[![Python Version](https://img.shields.io/badge/python-3.10%2B-blue.svg)](https://www.python.org/)
[![Flask Version](https://img.shields.io/badge/flask-3.0.3-green.svg)](https://palletsprojects.com/p/flask/)
[![scikit--learn](https://img.shields.io/badge/scikit--learn-1.5.0-orange.svg)](https://scikit-learn.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

## 📌 Project Overview
**Gaming Habit & Screen-Time Analyzer** is an educational, machine learning-driven web application designed to evaluate behavioral patterns surrounding video gaming, cumulative screen exposure, bedtime device hygiene, sleep duration, and academic productivity.

### Core Philosophy
Behavioral and psychological research demonstrates that **gaming duration alone does not determine problematic habits or behavioral friction**. High gaming hours in an individual who maintains regular sleep, exercises, and completes academic priorities does not equate to problematic risk. Conversely, someone gaming moderate hours while experiencing compulsive urges, difficulty stopping, late-night bedtime device use, and academic procrastination demonstrates higher habit strain. 

This platform evaluates **24 multidimensional behavioral parameters** to calculate an objective **Digital Habit Risk Score (0–100)** and categorizes risk into **Low Risk**, **Moderate Risk**, or **High Risk**.

---

## ⚠️ Important Educational & Research Disclaimer
> **CRITICAL:** This application is strictly an **educational behavioral-analysis project** created for self-awareness and lifestyle reflection. It is **NOT** a medical diagnostic tool or clinical psychological evaluation. It does not provide diagnoses for Internet Gaming Disorder (IGD) or clinical gaming addiction. Words such as *"medical diagnosis"* or *"addiction treatment"* are intentionally avoided throughout the platform. Anyone experiencing persistent distress should consult licensed healthcare or mental health professionals.

---

## 🚀 Key Features

1. **Multi-Factor Behavioral Assessment:**
   - 24 validated inputs across 7 life domains: Basic Demographics, Gaming Habits, Screen Time, Sleep Hygiene, Study/Work, Physical Activity, and Well-being.
   - Cross-variable client and server-side validation preventing impossible daily time budgets.

2. **Machine Learning Predictive Engine:**
   - Evaluates and compares three algorithms: **Random Forest Classifier**, **Decision Tree Classifier**, and **Logistic Regression**.
   - Automatically selects the best-performing model (Random Forest: ~92.5% accuracy, 92.5% F1-score).
   - Generates a granular **Digital Habit Risk Score (0–100)** and prediction confidence interval.

3. **Sub-Domain Risk Deconstruction:**
   - **Gaming Habit Risk (%)**: Playtime, session counts, and loss-of-control indicators.
   - **Screen-Time Risk (%)**: Total daily screen and smartphone exposure.
   - **Sleep Impact (%)**: Bedtime screen exposure, sleep debt, and rest quality.
   - **Study/Work Impact (%)**: Academic interference and prioritization displacement.

4. **Interactive "What If?" AI Simulator:**
   - Real-time what-if simulation tool allowing users to tweak gaming hours, sleep, screen time, and study commitments.
   - Re-runs the ML model instantly to calculate projected risk reduction points and compare baseline vs. modified scores.

5. **Visual Analytics Dashboard (Chart.js):**
   - 1. Gaming Hours vs. Screen Time (Stacked analysis)
   - 2. Sleep Duration vs. Gaming Playtime (Inverse correlation)
   - 3. Study/Work Hours vs. Gaming Hours (Academic trade-offs)
   - 4. Risk Score Historical Progression Trend
   - 5. 7-Day Weekly Distribution Radar Chart

6. **7-Day Weekly Tracking & Balance Gamification:**
   - Mon–Sun habit log with daily updates and automated weekly balance reports.
   - Mindful achievements (3-Day Balanced Gaming, 7-Day Screen Improvement, Sleep Goal Achieved) designed specifically to reinforce digital equilibrium rather than compulsive play.

7. **Historical Assessment Persistence:**
   - Backed by an automated **SQLite database (`database.db`)**.
   - Full history table with viewable detail snapshots, single-item deletion, and history clearing.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend UI** | HTML5, CSS3, JavaScript, Tailwind CSS, Lucide Icons |
| **Data Visualization** | Chart.js 4.x (Responsive Canvas Charts) |
| **Backend Framework** | Python 3.10+, Flask REST API |
| **Machine Learning** | scikit-learn, NumPy, pandas, joblib |
| **Database** | SQLite3 (`database/database.db`) |
| **Exploratory Analysis** | Jupyter Notebook (`notebooks/model_analysis.ipynb`) |

---

## 🧠 Machine Learning Methodology

### 1. Feature Representation (21 Inputs)
The model takes 21 preprocessed numerical and ordinal features:
`age`, `gaming_hours`, `gaming_sessions`, `gaming_days_per_week`, `gaming_before_sleep`, `difficulty_stopping`, `failed_to_reduce`, `gaming_affects_study`, `total_screen_time`, `non_gaming_screen_time`, `smartphone_hours`, `sleep_hours`, `device_in_bed`, `sleep_quality`, `study_hours`, `study_interference`, `physical_activity`, `exercise_frequency`, `stress_level`, `mood`, `daytime_tiredness`.

### 2. Dataset (`data/gaming_habits.csv`)
- **Type:** Synthetic / Demo Dataset for educational research (1,200 records).
- **Labeling:** Explicitly labeled as synthetic research data to uphold academic integrity.
- **Split:** 80% Training (960 samples), 20% Held-Out Testing (240 samples), stratified by risk class.

### 3. Model Benchmark Comparison

| Model | Accuracy | Weighted Precision | Weighted Recall | Weighted F1-Score | Status |
|---|---|---|---|---|---|
| **Random Forest Classifier** | **92.50%** | **92.64%** | **92.50%** | **92.52%** | **Selected Best** |
| Decision Tree Classifier | 86.67% | 86.81% | 86.67% | 86.72% | Evaluated |
| Logistic Regression | 84.17% | 84.52% | 84.17% | 84.28% | Evaluated |

### 4. Top Feature Importances (Gini Impurity)
1. `gaming_hours` (16.5%)
2. `difficulty_stopping` (13.8%) — *Loss of control*
3. `study_interference` (12.4%) — *Consequence*
4. `total_screen_time` (9.8%)
5. `sleep_hours` (9.2%) — *Sleep debt*
6. `failed_to_reduce` (8.1%) — *Compulsive cue*
7. `gaming_affects_study` (7.5%)

---

## ⚙️ Installation & Setup Guide

### 1. Clone or Extract Repository
```bash
git clone https://github.com/example/gaming-habit-analyzer.git
cd gaming-habit-analyzer
```

### 2. Set Up Virtual Environment

**On Linux / macOS:**
```bash
python3 -m venv venv
source venv/bin/activate
```

**On Windows:**
```cmd
python -m venv venv
venv\Scripts\activate
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

### 4. Train the Machine Learning Model
Run the automated pipeline to process `data/gaming_habits.csv`, evaluate all three algorithms, and serialize `model/random_forest.pkl` and `model/model_metrics.json`:
```bash
python model/train_model.py
```

### 5. Launch the Flask Web Application
```bash
python app.py
```

Open your web browser and navigate to:
```
http://127.0.0.1:5000
```

---

## 📡 REST API Documentation

### 1. `POST /predict`
Evaluates behavioral inputs and returns predicted risk, score, and personalized recommendations.

**Request Body (JSON):**
```json
{
  "age": 21,
  "gender": "Male",
  "gaming_hours": 3.5,
  "gaming_sessions": 3,
  "gaming_days_per_week": 5,
  "gaming_platform": "PC",
  "game_category": "Battle Royale",
  "gaming_before_sleep": 2,
  "difficulty_stopping": 2,
  "failed_to_reduce": 0,
  "gaming_affects_study": 2,
  "total_screen_time": 8.0,
  "non_gaming_screen_time": 4.5,
  "smartphone_hours": 4.0,
  "sleep_hours": 6.5,
  "device_in_bed": 3,
  "sleep_quality": 3,
  "study_hours": 4.0,
  "study_interference": 2,
  "physical_activity": 0.8,
  "exercise_frequency": 1,
  "stress_level": 6,
  "mood": 3,
  "daytime_tiredness": 2
}
```

**Response (JSON, Status 200):**
```json
{
  "risk_level": "Moderate Risk",
  "risk_score": 48,
  "confidence": 0.83,
  "gaming_risk": 52,
  "screen_risk": 54,
  "sleep_impact": 42,
  "study_impact": 40,
  "lifestyle_impact": 41,
  "recommendations": [
    "Maintain structured gaming sessions by setting a timer before starting a match.",
    "Consider establishing a 45-minute screen-free wind-down routine before sleep."
  ]
}
```

### 2. `POST /save-analysis`
Validates, scores, and persists the snapshot into the SQLite database. Returns record ID and timestamp (Status 201).

### 3. `GET /api/history`
Returns an array of all saved analysis records ordered by newest first.

### 4. `DELETE /history/<id>`
Deletes a specific record by primary key ID.

### 5. `POST /clear-history`
Empties the SQLite `analyses` table.

---

## 🏛️ Project Architecture & Documentation

```
gaming-habit-analyzer/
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
    └── model_analysis.ipynb    # Jupyter EDA & model experimentation
```

---

## 🔮 Limitations & Future Enhancements
- **Wearable Integration:** Direct sync with smartwatches (Apple Health, Fitbit) to log sleep and sedentary time automatically without self-reporting bias.
- **Longitudinal Trend Modeling:** Recurrent Neural Networks (LSTM) to forecast habit degradation weeks in advance.
- **Parental & Student Study Modes:** Custom profile presets tailored for primary school students vs. university researchers.

---

## 📜 Academic Attribution
Developed as an applied **AI/ML College Mini-Project**:
*“Gaming Habit & Screen-Time Analyzer: An AI-Powered Web Application for Digital Habit Risk Analysis”*.
Designed for computer science and data engineering demonstration purposes.
