-- SQLite Database Schema for Gaming Habit & Screen-Time Analyzer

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

CREATE INDEX IF NOT EXISTS idx_analyses_timestamp ON analyses(timestamp);
