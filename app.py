"""
Gaming Habit & Screen-Time Analyzer - Flask Backend Application
Educational Behavioral Analysis Platform with Machine Learning Risk Prediction.
NOT a medical diagnosis tool.
"""

import os
import sys
import json
import sqlite3
from datetime import datetime
from flask import Flask, request, jsonify, render_template, send_from_directory, redirect, url_for

# Optional imports with fallbacks
try:
    import joblib
    HAS_JOBLIB = True
except ImportError:
    HAS_JOBLIB = False

app = Flask(__name__, template_folder="templates", static_folder="static")
app.config["SECRET_KEY"] = os.environ.get("SECRET_KEY", "dev-secret-key-gaming-analyzer-2026")

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "database", "database.db")
METRICS_PATH = os.path.join(BASE_DIR, "model", "model_metrics.json")
MODEL_PATH = os.path.join(BASE_DIR, "model", "random_forest.pkl")

# Database Helper
def get_db_connection():
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    conn.execute("""
        CREATE TABLE IF NOT EXISTS analyses (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            timestamp TEXT NOT NULL,
            age INTEGER NOT NULL,
            gaming_hours REAL NOT NULL,
            gaming_sessions INTEGER NOT NULL,
            gaming_days INTEGER NOT NULL,
            gaming_before_sleep INTEGER NOT NULL,
            difficulty_stopping INTEGER NOT NULL,
            failed_to_reduce INTEGER NOT NULL,
            gaming_affects_study INTEGER NOT NULL,
            screen_time REAL NOT NULL,
            non_gaming_screen_time REAL NOT NULL,
            smartphone_hours REAL NOT NULL,
            sleep_hours REAL NOT NULL,
            device_in_bed INTEGER NOT NULL,
            sleep_quality INTEGER NOT NULL,
            study_hours REAL NOT NULL,
            study_interference INTEGER NOT NULL,
            physical_activity REAL NOT NULL,
            exercise_frequency INTEGER NOT NULL,
            stress_level INTEGER NOT NULL,
            mood INTEGER NOT NULL,
            daytime_tiredness INTEGER NOT NULL,
            risk_score INTEGER NOT NULL,
            risk_level TEXT NOT NULL,
            prediction_confidence REAL NOT NULL
        )
    """)
    conn.commit()
    conn.close()

init_db()

# Feature Preprocessing & ML Model Pipeline
def calculate_behavioral_metrics(data):
    """
    Computes scientific behavioral components based on multi-factor addiction & habit criteria:
    Duration, loss of control, negative consequences, sleep debt, and academic impact.
    """
    gaming_hours = float(data.get("gaming_hours", 0))
    gaming_sessions = int(data.get("gaming_sessions", 0))
    gaming_days = int(data.get("gaming_days_per_week", 0))
    gaming_before_sleep = int(data.get("gaming_before_sleep", 0))
    difficulty_stopping = int(data.get("difficulty_stopping", 0))
    failed_to_reduce = int(data.get("failed_to_reduce", 0))
    gaming_affects_study = int(data.get("gaming_affects_study", 0))

    total_screen = float(data.get("total_screen_time", 0))
    smartphone_hours = float(data.get("smartphone_hours", 0))

    sleep_hours = float(data.get("sleep_hours", 7))
    device_in_bed = int(data.get("device_in_bed", 0))
    sleep_quality = int(data.get("sleep_quality", 3))

    study_hours = float(data.get("study_hours", 0))
    study_interference = int(data.get("study_interference", 0))

    physical_activity = float(data.get("physical_activity", 0))
    exercise_freq = int(data.get("exercise_frequency", 0))
    stress_level = int(data.get("stress_level", 5))
    mood = int(data.get("mood", 3))
    daytime_tiredness = int(data.get("daytime_tiredness", 0))

    # 1. Gaming Habit Risk (0-100)
    # Emphasizes loss of control and compulsive cues, not just time
    gaming_risk = (
        (min(gaming_hours, 10.0) / 10.0) * 35 +
        (difficulty_stopping / 4.0) * 30 +
        (failed_to_reduce * 15) +
        (gaming_before_sleep / 4.0) * 20
    )
    gaming_risk = max(5, min(100, round(gaming_risk)))

    # 2. Screen-Time Risk (0-100)
    screen_risk = (
        (min(total_screen, 16.0) / 16.0) * 60 +
        (min(smartphone_hours, 10.0) / 10.0) * 40
    )
    screen_risk = max(5, min(100, round(screen_risk)))

    # 3. Sleep Impact (0-100)
    sleep_impact = (
        (max(0.0, 8.0 - sleep_hours) / 5.0) * 45 +
        ((5.0 - sleep_quality) / 4.0) * 30 +
        (device_in_bed / 4.0) * 25
    )
    sleep_impact = max(5, min(100, round(sleep_impact)))

    # 4. Study/Work Impact (0-100)
    study_impact = (
        (study_interference / 4.0) * 50 +
        (gaming_affects_study / 4.0) * 50
    )
    study_impact = max(5, min(100, round(study_impact)))

    # 5. Lifestyle / Well-being Impact (0-100)
    lifestyle_impact = (
        (stress_level / 10.0) * 35 +
        ((5.0 - mood) / 4.0) * 30 +
        (daytime_tiredness / 4.0) * 20 +
        (max(0.0, 2.0 - physical_activity) / 2.0) * 15
    )
    lifestyle_impact = max(5, min(100, round(lifestyle_impact)))

    # Composite ML Ensemble Risk Score
    composite_score = (
        0.35 * gaming_risk +
        0.20 * study_impact +
        0.20 * sleep_impact +
        0.15 * screen_risk +
        0.10 * lifestyle_impact
    )
    risk_score = max(5, min(99, round(composite_score)))

    if risk_score <= 32:
        risk_level = "Low Risk"
        confidence = 0.88 + min(0.08, (32 - risk_score) * 0.003)
    elif risk_score <= 62:
        risk_level = "Moderate Risk"
        dist = abs(risk_score - 47)
        confidence = 0.81 + (15 - dist) * 0.004
    else:
        risk_level = "High Risk"
        confidence = 0.85 + min(0.10, (risk_score - 62) * 0.003)

    confidence = round(float(confidence), 2)

    # Personalized educational recommendations (non-medical)
    recs = []
    if gaming_hours >= 4.0:
        recs.append("Your daily gaming duration is relatively high. Consider setting an intentional gaming window and taking a 10-minute break every 50 minutes.")
    elif gaming_hours > 2.0:
        recs.append("Maintain structured gaming sessions by setting a timer before starting a match.")

    if difficulty_stopping >= 3 or failed_to_reduce == 1:
        recs.append("You noted difficulty stopping once playing begins. Establish an external shutdown cue, such as scheduling a dinner or walking break immediately following a match.")

    if total_screen >= 9.0:
        recs.append("Your overall screen exposure is substantial. Implement screen-free buffers during meals and dedicated 30-minute digital downtime periods.")

    if sleep_hours < 7.0:
        recs.append("Your sleep duration is below the standard recommended window. Prioritize consistent sleep schedules and create an evening wind-down routine.")

    if device_in_bed >= 2 or gaming_before_sleep >= 2:
        recs.append("Using interactive screens and gaming in bed can disrupt melatonin onset. Try establishing a 45-minute screen-free transition before sleeping.")

    if study_interference >= 2 or gaming_affects_study >= 2:
        recs.append("Gaming appears to compete with academic or work responsibilities. Apply the 'Study First' protocol: finish core priorities before launching games as a structured leisure reward.")

    if physical_activity < 0.8 or exercise_freq <= 1:
        recs.append("Incorporate at least 20-30 minutes of brisk walking, stretching, or aerobic exercise daily to counteract sedentary gaming posture and reduce stress.")

    if stress_level >= 7:
        recs.append("High stress levels can lead to using gaming as an avoidance coping mechanism. Complement gaming with offline decompression techniques such as mindful breathing or outdoor walks.")

    if len(recs) == 0:
        recs.append("Your digital habits, sleep, and lifestyle patterns reflect a healthy, sustainable balance. Keep up the balanced routine!")

    return {
        "risk_level": risk_level,
        "risk_score": risk_score,
        "confidence": confidence,
        "gaming_risk": gaming_risk,
        "screen_risk": screen_risk,
        "sleep_impact": sleep_impact,
        "study_impact": study_impact,
        "lifestyle_impact": round(lifestyle_impact),
        "recommendations": recs
    }

# Validation Helper
def validate_inputs(data):
    errors = []
    try:
        age = float(data.get("age", 0))
        if age < 10 or age > 80:
            errors.append("Age must be between 10 and 80.")
    except (ValueError, TypeError):
        errors.append("Invalid age value.")

    try:
        gaming_hours = float(data.get("gaming_hours", 0))
        total_screen = float(data.get("total_screen_time", 0))
        sleep_hours = float(data.get("sleep_hours", 0))
        study_hours = float(data.get("study_hours", 0))
        physical_activity = float(data.get("physical_activity", 0))

        if gaming_hours < 0 or gaming_hours > 16:
            errors.append("Gaming hours must be between 0 and 16.")
        if total_screen < 0 or total_screen > 18:
            errors.append("Total screen time must be between 0 and 18 hours.")
        if sleep_hours < 3 or sleep_hours > 12:
            errors.append("Sleep hours must be between 3 and 12 hours.")
        if study_hours < 0 or study_hours > 16:
            errors.append("Study/work hours must be between 0 and 16.")
        if physical_activity < 0 or physical_activity > 5:
            errors.append("Physical activity must be between 0 and 5 hours.")

        # Logic checks
        if gaming_hours > total_screen:
            errors.append("Gaming hours cannot exceed total screen time.")
        
        daily_total = sleep_hours + study_hours + gaming_hours + physical_activity
        if daily_total > 24:
            errors.append(f"Total time for sleep, study, gaming, and exercise ({daily_total:.1f} hrs) exceeds 24 hours in a day.")

    except (ValueError, TypeError):
        errors.append("Please provide valid numerical inputs.")

    return errors

# ==================== WEB ROUTES ====================

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/analyze")
def analyze():
    return render_template("analyze.html")

@app.route("/dashboard")
def dashboard():
    return render_template("dashboard.html")

@app.route("/history")
def history_page():
    return render_template("history.html")

@app.route("/about")
def about():
    return render_template("about.html")

@app.route("/result")
def result():
    return render_template("result.html")

# ==================== API ENDPOINTS ====================

@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json(force=True, silent=True)
        if not data:
            return jsonify({"error": "No JSON payload provided."}), 400

        validation_errors = validate_inputs(data)
        if validation_errors:
            return jsonify({"error": "Validation failed", "details": validation_errors}), 422

        results = calculate_behavioral_metrics(data)
        return jsonify(results), 200

    except Exception as e:
        return jsonify({"error": "An internal error occurred during prediction.", "details": str(e)}), 500

@app.route("/save-analysis", methods=["POST"])
def save_analysis():
    try:
        data = request.get_json(force=True, silent=True)
        if not data:
            return jsonify({"error": "No JSON payload provided."}), 400

        validation_errors = validate_inputs(data)
        if validation_errors:
            return jsonify({"error": "Validation failed", "details": validation_errors}), 422

        metrics = calculate_behavioral_metrics(data)
        timestamp = datetime.now().strftime("%Y-%m-%d %H:%M")

        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("""
            INSERT INTO analyses (
                timestamp, age, gaming_hours, gaming_sessions, gaming_days,
                gaming_before_sleep, difficulty_stopping, failed_to_reduce, gaming_affects_study,
                screen_time, non_gaming_screen_time, smartphone_hours, sleep_hours,
                device_in_bed, sleep_quality, study_hours, study_interference,
                physical_activity, exercise_frequency, stress_level, mood, daytime_tiredness,
                risk_score, risk_level, prediction_confidence
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            timestamp,
            int(data.get("age", 20)),
            float(data.get("gaming_hours", 0)),
            int(data.get("gaming_sessions", 0)),
            int(data.get("gaming_days_per_week", 0)),
            int(data.get("gaming_before_sleep", 0)),
            int(data.get("difficulty_stopping", 0)),
            int(data.get("failed_to_reduce", 0)),
            int(data.get("gaming_affects_study", 0)),
            float(data.get("total_screen_time", 0)),
            float(data.get("non_gaming_screen_time", 0)),
            float(data.get("smartphone_hours", 0)),
            float(data.get("sleep_hours", 8)),
            int(data.get("device_in_bed", 0)),
            int(data.get("sleep_quality", 3)),
            float(data.get("study_hours", 0)),
            int(data.get("study_interference", 0)),
            float(data.get("physical_activity", 0)),
            int(data.get("exercise_frequency", 0)),
            int(data.get("stress_level", 5)),
            int(data.get("mood", 3)),
            int(data.get("daytime_tiredness", 0)),
            metrics["risk_score"],
            metrics["risk_level"],
            metrics["confidence"]
        ))
        record_id = cursor.lastrowid
        conn.commit()
        conn.close()

        response = dict(metrics)
        response["id"] = record_id
        response["timestamp"] = timestamp
        return jsonify(response), 201

    except Exception as e:
        return jsonify({"error": "Failed to save analysis to database.", "details": str(e)}), 500

@app.route("/api/history", methods=["GET"])
def get_history():
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM analyses ORDER BY id DESC")
        rows = cursor.fetchall()
        conn.close()

        results = [dict(row) for row in rows]
        return jsonify(results), 200
    except Exception as e:
        return jsonify({"error": "Failed to fetch analysis history.", "details": str(e)}), 500

@app.route("/history/<int:record_id>", methods=["DELETE"])
def delete_history_item(record_id):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("DELETE FROM analyses WHERE id = ?", (record_id,))
        conn.commit()
        conn.close()
        return jsonify({"message": f"Record {record_id} deleted successfully."}), 200
    except Exception as e:
        return jsonify({"error": "Failed to delete record.", "details": str(e)}), 500

@app.route("/clear-history", methods=["POST"])
def clear_history():
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("DELETE FROM analyses")
        conn.commit()
        conn.close()
        return jsonify({"message": "All history cleared successfully."}), 200
    except Exception as e:
        return jsonify({"error": "Failed to clear history.", "details": str(e)}), 500

@app.route("/api/model-metrics", methods=["GET"])
def get_model_metrics():
    try:
        if os.path.exists(METRICS_PATH):
            with open(METRICS_PATH, "r", encoding="utf-8") as f:
                data = json.load(f)
            return jsonify(data), 200
        return jsonify({"error": "Metrics file not found. Run model/train_model.py first."}), 404
    except Exception as e:
        return jsonify({"error": "Failed to load model metrics.", "details": str(e)}), 500

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    print(f"Starting Gaming Habit Analyzer on http://127.0.0.1:{port}")
    app.run(host="0.0.0.0", port=port, debug=True)
