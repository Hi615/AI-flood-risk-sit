import React from 'react'
import './ModelFooter.css'

const LABELS = {
  annual_rainfall_mm: 'Rainfall',
  elevation_m: 'Elevation',
  drainage_density: 'Drainage density',
  distance_to_river_km: 'River proximity',
  historical_flood_events_10yr: 'Flood history',
  pct_low_lying_area: 'Low-lying area',
  population_density_per_km2: 'Population density',
}

export default function ModelFooter({ info, importances }) {
  const entries = Object.entries(importances)
  const max = Math.max(...entries.map(([, v]) => v))

  return (
    <footer className="model-footer">
      <div className="model-footer__info">
        <div className="model-footer__label">MODEL</div>
        <div className="model-footer__value">{info.type}</div>
        <div className="model-footer__meta">
          <span>{info.n_estimators} trees</span>
          <span className="dot">·</span>
          <span>R² {info.test_r2}</span>
          <span className="dot">·</span>
          <span>MAE {info.test_mae}</span>
        </div>
      </div>

      <div className="model-footer__divider" />

      <div className="model-footer__importances">
        <div className="model-footer__label">FEATURE INFLUENCE ON RISK SCORE</div>
        <div className="importance-bars">
          {entries.map(([key, val]) => (
            <div className="importance-bar" key={key}>
              <span className="importance-bar__label">{LABELS[key] || key}</span>
              <div className="importance-bar__track">
                <div
                  className="importance-bar__fill"
                  style={{ width: `${(val / max) * 100}%` }}
                />
              </div>
              <span className="importance-bar__val">{(val * 100).toFixed(0)}%</span>
            </div>
          ))}
        </div>
      </div>
    </footer>
  )
}
