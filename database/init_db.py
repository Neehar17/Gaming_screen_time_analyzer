"""
Database Initialization Script for Gaming Habit & Screen-Time Analyzer
Creates SQLite tables and seeds realistic sample analyses.
"""

import sqlite3
import os
from datetime import datetime, timedelta

DB_PATH = os.path.join(os.path.dirname(__file__), "database.db")

SCHEMA_SQL = """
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
);
"""

def init_db():
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.executescript(SCHEMA_SQL)

    # Check if table already has rows
    cursor.execute("SELECT COUNT(*) FROM analyses")
    count = cursor.fetchone()[0]

    if count == 0:
        print("Seeding sample historical analyses...")
        base_time = datetime.now()
        samples = [
            (
                (base_time - timedelta(days=14)).strftime("%Y-%m-%d %H:%M"),
                21, 6.5, 4, 7, 3, 3, 1, 3, 11.5, 5.0, 6.0, 5.5, 3, 2, 2.5, 3, 0.5, 0, 8, 2, 3, 76, "High Risk", 0.88
            ),
            (
                (base_time - timedelta(days=10)).strftime("%Y-%m-%d %H:%M"),
                21, 5.0, 3, 6, 2, 2, 1, 2, 9.5, 4.5, 5.0, 6.0, 2, 3, 3.5, 2, 1.0, 1, 6, 3, 2, 58, "Moderate Risk", 0.82
            ),
            (
                (base_time - timedelta(days=7)).strftime("%Y-%m-%d %H:%M"),
                21, 4.0, 3, 5, 2, 2, 0, 2, 8.5, 4.5, 4.0, 6.8, 2, 3, 4.5, 1, 1.2, 2, 5, 3, 1, 47, "Moderate Risk", 0.84
            ),
            (
                (base_time - timedelta(days=3)).strftime("%Y-%m-%d %H:%M"),
                21, 2.5, 2, 4, 1, 1, 0, 1, 7.0, 4.5, 3.5, 7.5, 1, 4, 5.5, 1, 1.5, 2, 3, 4, 1, 28, "Low Risk", 0.91
            ),
            (
                (base_time - timedelta(days=1)).strftime("%Y-%m-%d %H:%M"),
                21, 2.0, 1, 4, 0, 1, 0, 0, 6.5, 4.5, 3.0, 8.0, 1, 4, 6.0, 0, 2.0, 3, 2, 5, 0, 22, "Low Risk", 0.94
            )
        ]

        cursor.executemany("""
            INSERT INTO analyses (
                timestamp, age, gaming_hours, gaming_sessions, gaming_days,
                gaming_before_sleep, difficulty_stopping, failed_to_reduce, gaming_affects_study,
                screen_time, non_gaming_screen_time, smartphone_hours, sleep_hours,
                device_in_bed, sleep_quality, study_hours, study_interference,
                physical_activity, exercise_frequency, stress_level, mood, daytime_tiredness,
                risk_score, risk_level, prediction_confidence
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, samples)

        conn.commit()
        print(f"Database initialized and seeded with {len(samples)} records at {DB_PATH}")
    else:
        print(f"Database already exists with {count} records.")

    conn.close()

if __name__ == "__main__":
    init_db()
