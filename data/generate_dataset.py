"""
Dataset Generation Script for Gaming Habit & Screen-Time Analyzer
Generates 1,200 synthetic behavioral records adhering to behavioral science correlations.
Label: SYNTHETIC/DEMO DATA for educational research. Not clinical diagnostic data.
"""

import csv
import random
import os
import json
import math

def generate_dataset(num_records=1200, output_path="data/gaming_habits.csv"):
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    random.seed(42)

    fieldnames = [
        "id", "age", "gender", "gaming_hours", "gaming_sessions", "gaming_days_per_week",
        "gaming_platform", "game_category", "gaming_before_sleep", "difficulty_stopping",
        "failed_to_reduce", "gaming_affects_study", "total_screen_time", "non_gaming_screen_time",
        "smartphone_hours", "sleep_hours", "device_in_bed", "sleep_quality",
        "study_hours", "study_interference", "physical_activity", "exercise_frequency",
        "stress_level", "mood", "daytime_tiredness", "risk_score", "risk_level"
    ]

    genders = ["Male", "Female", "Other", "Prefer not to say"]
    platforms = ["Mobile", "PC", "Console", "Multiple"]
    categories = ["Action", "Adventure", "Battle Royale", "Sports", "Strategy", "RPG", "Casual", "Other"]

    records = []

    for i in range(1, num_records + 1):
        # We model three general behavioral archetypes + random natural variation
        archetype = random.choices(["balanced", "moderate_risk", "high_risk"], weights=[0.38, 0.35, 0.27])[0]

        age = random.randint(14, 45) if random.random() < 0.85 else random.randint(10, 70)
        gender = random.choices(genders, weights=[0.55, 0.38, 0.04, 0.03])[0]
        platform = random.choices(platforms, weights=[0.40, 0.35, 0.15, 0.10])[0]
        category = random.choice(categories)

        if archetype == "balanced":
            # Balanced lifestyle: moderate/low gaming, good sleep, active, low interference
            gaming_hours = round(random.uniform(0.5, 2.5), 1)
            gaming_sessions = random.randint(1, 3)
            gaming_days = random.randint(1, 5)
            non_gaming = round(random.uniform(2.0, 5.0), 1)
            total_screen = round(gaming_hours + non_gaming + random.uniform(0.2, 1.0), 1)
            smartphone = round(min(total_screen, random.uniform(1.5, 4.0)), 1)
            
            sleep_hours = round(random.uniform(7.0, 9.0), 1)
            sleep_quality = random.choices([3, 4, 5], weights=[0.2, 0.5, 0.3])[0]
            study_hours = round(random.uniform(4.0, 7.5), 1)
            physical_activity = round(random.uniform(1.0, 2.5), 1)
            exercise_freq = random.choices([1, 2, 3], weights=[0.25, 0.45, 0.30])[0]
            
            stress_level = random.randint(1, 5)
            mood = random.choices([3, 4, 5], weights=[0.2, 0.5, 0.3])[0]
            daytime_tiredness = random.choices([0, 1, 2], weights=[0.5, 0.35, 0.15])[0]
            
            gaming_before_sleep = random.choices([0, 1, 2], weights=[0.4, 0.4, 0.2])[0]
            difficulty_stopping = random.choices([0, 1, 2], weights=[0.6, 0.3, 0.1])[0]
            failed_to_reduce = random.choices([0, 1], weights=[0.85, 0.15])[0]
            gaming_affects_study = random.choices([0, 1], weights=[0.8, 0.2])[0]
            device_in_bed = random.choices([0, 1, 2], weights=[0.3, 0.4, 0.3])[0]
            study_interference = random.choices([0, 1], weights=[0.75, 0.25])[0]

        elif archetype == "moderate_risk":
            # Moderate risk: higher screen time, some sleep delay, occasional interference
            gaming_hours = round(random.uniform(2.5, 5.5), 1)
            gaming_sessions = random.randint(2, 5)
            gaming_days = random.randint(4, 7)
            non_gaming = round(random.uniform(3.0, 6.5), 1)
            total_screen = round(gaming_hours + non_gaming + random.uniform(0.5, 1.5), 1)
            smartphone = round(min(total_screen, random.uniform(3.0, 6.0)), 1)
            
            sleep_hours = round(random.uniform(5.5, 7.0), 1)
            sleep_quality = random.choices([2, 3, 4], weights=[0.35, 0.50, 0.15])[0]
            study_hours = round(random.uniform(2.5, 5.5), 1)
            physical_activity = round(random.uniform(0.3, 1.2), 1)
            exercise_freq = random.choices([0, 1, 2], weights=[0.4, 0.4, 0.2])[0]
            
            stress_level = random.randint(4, 7)
            mood = random.choices([2, 3, 4], weights=[0.3, 0.5, 0.2])[0]
            daytime_tiredness = random.choices([1, 2, 3], weights=[0.25, 0.50, 0.25])[0]
            
            gaming_before_sleep = random.choices([1, 2, 3], weights=[0.2, 0.5, 0.3])[0]
            difficulty_stopping = random.choices([1, 2, 3], weights=[0.2, 0.5, 0.3])[0]
            failed_to_reduce = random.choices([0, 1], weights=[0.55, 0.45])[0]
            gaming_affects_study = random.choices([1, 2, 3], weights=[0.35, 0.45, 0.20])[0]
            device_in_bed = random.choices([2, 3, 4], weights=[0.3, 0.45, 0.25])[0]
            study_interference = random.choices([1, 2, 3], weights=[0.3, 0.5, 0.2])[0]

        else:
            # High risk: heavy gaming/screen time, sleep deprivation, loss of control, study impact
            gaming_hours = round(random.uniform(5.5, 11.0), 1)
            gaming_sessions = random.randint(4, 8)
            gaming_days = random.randint(6, 7)
            non_gaming = round(random.uniform(4.0, 7.5), 1)
            total_screen = round(gaming_hours + non_gaming + random.uniform(0.5, 2.0), 1)
            smartphone = round(min(total_screen, random.uniform(4.5, 8.5)), 1)
            
            sleep_hours = round(random.uniform(3.5, 5.5), 1)
            sleep_quality = random.choices([1, 2, 3], weights=[0.45, 0.45, 0.10])[0]
            study_hours = round(random.uniform(0.5, 3.0), 1)
            physical_activity = round(random.uniform(0.0, 0.5), 1)
            exercise_freq = random.choices([0, 1], weights=[0.75, 0.25])[0]
            
            stress_level = random.randint(7, 10)
            mood = random.choices([1, 2, 3], weights=[0.45, 0.40, 0.15])[0]
            daytime_tiredness = random.choices([2, 3, 4], weights=[0.15, 0.45, 0.40])[0]
            
            gaming_before_sleep = random.choices([3, 4], weights=[0.4, 0.6])[0]
            difficulty_stopping = random.choices([3, 4], weights=[0.45, 0.55])[0]
            failed_to_reduce = random.choices([0, 1], weights=[0.15, 0.85])[0]
            gaming_affects_study = random.choices([3, 4], weights=[0.45, 0.55])[0]
            device_in_bed = random.choices([3, 4], weights=[0.35, 0.65])[0]
            study_interference = random.choices([3, 4], weights=[0.4, 0.6])[0]

        # Ensure realistic constraints
        total_screen = max(total_screen, gaming_hours + 0.5)
        total_screen = min(total_screen, 18.0)
        non_gaming = max(0.1, round(total_screen - gaming_hours, 1))
        smartphone = min(smartphone, total_screen)

        # Composite multi-factor risk calculation (research-based behavioral indicators)
        # Note: gaming duration is only one component; loss of control & negative consequence are vital!
        c_gaming = (
            (min(gaming_hours, 10.0) / 10.0) * 35 +
            (difficulty_stopping / 4.0) * 30 +
            (failed_to_reduce * 15) +
            (gaming_before_sleep / 4.0) * 20
        )  # 0-100

        c_screen = (
            (min(total_screen, 16.0) / 16.0) * 60 +
            (min(smartphone, 10.0) / 10.0) * 40
        )  # 0-100

        c_sleep = (
            (max(0, 8.0 - sleep_hours) / 5.0) * 45 +
            ((5 - sleep_quality) / 4.0) * 30 +
            (device_in_bed / 4.0) * 25
        )  # 0-100

        c_study = (
            (study_interference / 4.0) * 50 +
            (gaming_affects_study / 4.0) * 50
        )  # 0-100

        c_lifestyle = (
            (stress_level / 10.0) * 35 +
            ((5 - mood) / 4.0) * 30 +
            (daytime_tiredness / 4.0) * 20 +
            (max(0, 2.0 - physical_activity) / 2.0) * 15
        )  # 0-100

        # Weighted combination: 35% gaming behavior & control, 20% study interference, 20% sleep impact, 15% screen time, 10% lifestyle
        raw_score = (
            0.35 * c_gaming +
            0.20 * c_study +
            0.20 * c_sleep +
            0.15 * c_screen +
            0.10 * c_lifestyle
        )

        # Add minor natural noise (-4 to +4)
        noise = random.uniform(-3.5, 3.5)
        final_score = int(max(5, min(98, round(raw_score + noise))))

        if final_score <= 32:
            risk_level = "Low Risk"
        elif final_score <= 62:
            risk_level = "Moderate Risk"
        else:
            risk_level = "High Risk"

        records.append({
            "id": i,
            "age": age,
            "gender": gender,
            "gaming_hours": gaming_hours,
            "gaming_sessions": gaming_sessions,
            "gaming_days_per_week": gaming_days,
            "gaming_platform": platform,
            "game_category": category,
            "gaming_before_sleep": gaming_before_sleep,
            "difficulty_stopping": difficulty_stopping,
            "failed_to_reduce": failed_to_reduce,
            "gaming_affects_study": gaming_affects_study,
            "total_screen_time": total_screen,
            "non_gaming_screen_time": non_gaming,
            "smartphone_hours": smartphone,
            "sleep_hours": sleep_hours,
            "device_in_bed": device_in_bed,
            "sleep_quality": sleep_quality,
            "study_hours": study_hours,
            "study_interference": study_interference,
            "physical_activity": physical_activity,
            "exercise_frequency": exercise_freq,
            "stress_level": stress_level,
            "mood": mood,
            "daytime_tiredness": daytime_tiredness,
            "risk_score": final_score,
            "risk_level": risk_level
        })

    with open(output_path, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(records)

    print(f"Generated {len(records)} synthetic records saved to {output_path}")

if __name__ == "__main__":
    generate_dataset()
