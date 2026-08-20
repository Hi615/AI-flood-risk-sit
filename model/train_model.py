import json
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, r2_score

df = pd.read_csv("odisha_flood_synthetic.csv")

FEATURES = [
    "annual_rainfall_mm", "elevation_m", "drainage_density",
    "distance_to_river_km", "historical_flood_events_10yr",
    "population_density_per_km2", "pct_low_lying_area",
]

X = df[FEATURES]
y = df["risk_score"]

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)

model = RandomForestRegressor(n_estimators=200, max_depth=6, random_state=42)
model.fit(X_train, y_train)

preds_test = model.predict(X_test)
mae = mean_absolute_error(y_test, preds_test)
r2 = r2_score(y_test, preds_test)
print(f"Test MAE: {mae:.2f}, R2: {r2:.3f}")

# Predict on full dataset (for demo, model "sees" all districts in output)
df["predicted_risk_score"] = model.predict(X).round(1)

def risk_category(score):
    if score >= 75: return "Severe"
    if score >= 55: return "High"
    if score >= 35: return "Moderate"
    return "Low"

df["risk_category"] = df["predicted_risk_score"].apply(risk_category)

importances = dict(zip(FEATURES, model.feature_importances_.round(3)))
importances = dict(sorted(importances.items(), key=lambda x: -x[1]))

output = {
    "model_info": {
        "type": "Random Forest Regressor",
        "n_estimators": 200,
        "test_mae": round(float(mae), 2),
        "test_r2": round(float(r2), 3),
        "trained_on": "Synthetic dataset (29 Odisha districts) combining rainfall, terrain, drainage & historical flood records",
    },
    "feature_importances": importances,
    "districts": df.drop(columns=["risk_score"]).rename(
        columns={"predicted_risk_score": "risk_score"}
    ).to_dict(orient="records"),
}

with open("../frontend/src/data/flood_risk_data.json", "w") as f:
    json.dump(output, f, indent=2)

print("Exported flood_risk_data.json")
print(json.dumps(importances, indent=2))
