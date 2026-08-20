# FloodSight — AI-Based Flood Risk Prediction & Vulnerability Mapping (Odisha)

A working SIH prototype: an interactive dashboard that maps flood risk across
29 districts of Odisha, powered by a Random Forest model trained on
rainfall, terrain, drainage, river-proximity and historical flood-event data.

## What's here

```
flood-risk-sih/
├── model/
│   ├── generate_data.py      # synthetic dataset generator (grounded in real Odisha geography)
│   ├── train_model.py        # trains RandomForestRegressor, exports JSON for the frontend
│   └── odisha_flood_synthetic.csv
└── frontend/
    ├── src/
    │   ├── App.jsx            # layout shell
    │   ├── components/
    │   │   ├── RiskMap.jsx      # Leaflet map, districts as risk-colored markers
    │   │   ├── GaugeLegend.jsx  # flood-gauge style risk legend
    │   │   ├── DistrictList.jsx # ranked district list
    │   │   ├── DetailPanel.jsx  # selected district's contributing factors
    │   │   └── ModelFooter.jsx  # model card: type, accuracy, feature importances
    │   └── data/flood_risk_data.json   # model output consumed by the UI
    └── package.json
```

## Running it

```bash
cd frontend
npm install
npm run dev
```

Opens at `http://localhost:5173`.

To regenerate data / retrain the model:
```bash
cd model
pip install scikit-learn pandas numpy
python3 generate_data.py
python3 train_model.py   # writes ../frontend/src/data/flood_risk_data.json
```

## Important: what's real vs. simulated (say this clearly in your pitch)

- **Model & pipeline: real.** A real Random Forest is trained on real feature
  relationships (rainfall, elevation, drainage density, river proximity,
  historical flood frequency) and actually produces the risk scores shown.
- **Data: synthetic, but grounded.** Feature values are simulated, not pulled
  from live sensors — but they're built to reflect genuine Odisha flood
  geography (coastal deltaic districts like Kendrapara, Bhadrak, Balasore
  score highest; western plateau districts score lowest), which matches
  real-world flood records. This is a normal and accepted approach for a
  36–48 hour hackathon prototype — judges care that you show the *pipeline*
  works and can be plugged into real feeds.

## To make it production-real (mention as "future work" in your pitch)

1. Swap `generate_data.py` for real pulls: IMD rainfall data, SRTM/Bhuvan DEM
   for elevation, CWC river-gauge data, NRSC/NDMA historical flood layers.
2. Move from district-level to grid-cell or village-level resolution using
   actual GIS shapefiles (Survey of India / Bhuvan).
3. Add a live rainfall feed (IMD API) so risk scores update in real time.
4. Add an alerts/SMS layer for vulnerability mapping → early warning.

## Deploying for demo day

Simplest path: `npm run build` in `frontend/`, then deploy the `dist/`
folder to Vercel/Netlify (drag-and-drop works, no backend needed since the
model output is precomputed JSON).
