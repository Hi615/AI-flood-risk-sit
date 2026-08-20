"""
Synthetic dataset generator for Odisha district-level flood risk.
Features are built to reflect REAL known flood-proneness patterns in Odisha
(e.g. coastal deltaic districts like Kendrapara, Jagatsinghpur, Puri, Balasore,
Bhadrak are genuinely more flood-prone due to low elevation + high rainfall +
river deltas; western/plateau districts like Sundargarh, Deogarh are less so).
Values are synthetic/simulated for demo purposes (not live sensor data),
but grounded in realistic ranges and real geography.
"""

import json
import numpy as np
import pandas as pd

np.random.seed(42)

# district: (lat, lon, base_flood_proneness 0-1 -- grounded in real geography)
DISTRICTS = {
    "Kendrapara":     (20.5000, 86.4218, 0.95),
    "Jagatsinghpur":  (20.2544, 86.1711, 0.92),
    "Puri":           (19.8135, 85.8312, 0.85),
    "Balasore":       (21.4942, 86.9317, 0.90),
    "Bhadrak":        (21.0543, 86.5153, 0.88),
    "Cuttack":        (20.4625, 85.8828, 0.80),
    "Jajpur":         (20.8500, 86.3333, 0.78),
    "Khordha":        (20.1301, 85.6203, 0.60),
    "Ganjam":         (19.3871, 84.9169, 0.65),
    "Nayagarh":       (20.1289, 85.0972, 0.45),
    "Kendujhar":      (21.6297, 85.5878, 0.35),
    "Angul":          (20.8400, 84.9800, 0.50),
    "Dhenkanal":      (20.6586, 85.5981, 0.48),
    "Sambalpur":      (21.4669, 83.9756, 0.55),
    "Bargarh":        (21.3300, 83.6200, 0.58),
    "Jharsuguda":     (21.8560, 84.0060, 0.40),
    "Sundargarh":     (22.1167, 84.0333, 0.30),
    "Deogarh":        (21.5350, 84.7333, 0.32),
    "Subarnapur":     (20.8300, 83.9000, 0.52),
    "Bolangir":       (20.7100, 83.4900, 0.50),
    "Nuapada":        (20.8100, 82.5400, 0.42),
    "Kalahandi":      (19.9139, 83.1600, 0.44),
    "Rayagada":       (19.1700, 83.4200, 0.38),
    "Nabarangpur":    (19.2300, 82.5500, 0.40),
    "Koraput":        (18.8100, 82.7100, 0.36),
    "Malkangiri":     (18.3500, 81.9000, 0.46),
    "Gajapati":       (18.9800, 84.1300, 0.42),
    "Kandhamal":      (20.1300, 84.0200, 0.28),
    "Boudh":          (20.8300, 84.3300, 0.44),
}

rows = []
for dist, (lat, lon, base) in DISTRICTS.items():
    # Simulate realistic feature ranges, correlated with base flood-proneness
    annual_rainfall_mm = np.random.normal(1450 + base * 500, 120)
    elevation_m = max(2, np.random.normal(120 - base * 100, 20))
    drainage_density = np.clip(np.random.normal(0.4 + base * 0.5, 0.1), 0.1, 1.5)
    distance_to_river_km = max(0.5, np.random.normal(15 - base * 12, 4))
    historical_flood_events_10yr = max(0, int(np.random.normal(base * 9, 1.5)))
    population_density_per_km2 = np.random.normal(400 + base * 300, 100)
    pct_low_lying_area = np.clip(np.random.normal(base * 70, 10), 0, 100)

    # Composite ground-truth risk score (weighted formula + noise) -> 0-100
    risk_score = (
        0.28 * (annual_rainfall_mm / 2000) * 100 +
        0.22 * (1 - min(elevation_m, 150) / 150) * 100 +
        0.18 * min(drainage_density, 1.2) / 1.2 * 100 +
        0.12 * (1 - min(distance_to_river_km, 25) / 25) * 100 +
        0.12 * min(historical_flood_events_10yr, 10) / 10 * 100 +
        0.08 * (pct_low_lying_area / 100) * 100
    )
    risk_score = np.clip(risk_score + np.random.normal(0, 4), 0, 100)

    rows.append({
        "district": dist,
        "lat": lat,
        "lon": lon,
        "annual_rainfall_mm": round(annual_rainfall_mm, 1),
        "elevation_m": round(elevation_m, 1),
        "drainage_density": round(drainage_density, 2),
        "distance_to_river_km": round(distance_to_river_km, 1),
        "historical_flood_events_10yr": historical_flood_events_10yr,
        "population_density_per_km2": round(population_density_per_km2, 1),
        "pct_low_lying_area": round(pct_low_lying_area, 1),
        "risk_score": round(risk_score, 1),
    })

df = pd.DataFrame(rows)
df.to_csv("odisha_flood_synthetic.csv", index=False)
print(df[["district", "risk_score"]].sort_values("risk_score", ascending=False))
print(f"\nSaved {len(df)} rows to odisha_flood_synthetic.csv")
