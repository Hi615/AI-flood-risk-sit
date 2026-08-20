import React from 'react'
import './DetailPanel.css'

const RISK_COLORS = {
  Low: '#35c98f',
  Moderate: '#e8c14a',
  High: '#e8863a',
  Severe: '#e04f4f',
}

const METRICS = [
  { key: 'annual_rainfall_mm', label: 'Annual rainfall', unit: 'mm', max: 2200 },
  { key: 'elevation_m', label: 'Elevation', unit: 'm', max: 150, invert: true },
  { key: 'drainage_density', label: 'Drainage density', unit: '', max: 1.2 },
  { key: 'distance_to_river_km', label: 'Distance to river', unit: 'km', max: 25, invert: true },
  { key: 'historical_flood_events_10yr', label: 'Flood events (10yr)', unit: '', max: 10 },
  { key: 'pct_low_lying_area', label: 'Low-lying area', unit: '%', max: 100 },
]

export default function DetailPanel({ district: d }) {
  if (!d) return null
  const color = RISK_COLORS[d.risk_category]

  return (
    <div className="detail-panel">
      <div className="detail-panel__head">
        <div>
          <div className="detail-panel__eyebrow">SELECTED DISTRICT</div>
          <h2>{d.district}</h2>
        </div>
        <div className="risk-badge" style={{ '--badge-color': color }}>
          <span className="risk-badge__score">{d.risk_score}</span>
          <span className="risk-badge__cat">{d.risk_category}</span>
        </div>
      </div>

      <div className="detail-panel__metrics">
        {METRICS.map((m) => {
          const val = d[m.key]
          const pct = Math.min(100, (val / m.max) * 100)
          return (
            <div className="metric-row" key={m.key}>
              <div className="metric-row__label">
                <span>{m.label}</span>
                <span className="metric-row__val">
                  {val}
                  {m.unit}
                </span>
              </div>
              <div className="metric-row__track">
                <div
                  className="metric-row__fill"
                  style={{ width: `${pct}%`, background: color }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
