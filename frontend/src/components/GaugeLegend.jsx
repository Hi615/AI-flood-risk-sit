import React from 'react'
import './GaugeLegend.css'

const BANDS = [
  { label: 'Severe', range: '75–100', color: '#e04f4f', from: 75, to: 100 },
  { label: 'High', range: '55–74', color: '#e8863a', from: 55, to: 75 },
  { label: 'Moderate', range: '35–54', color: '#e8c14a', from: 35, to: 55 },
  { label: 'Low', range: '0–34', color: '#35c98f', from: 0, to: 35 },
]

export default function GaugeLegend() {
  return (
    <div className="gauge-legend" role="group" aria-label="Flood risk gauge legend">
      <div className="gauge-legend__title">RISK GAUGE</div>
      <div className="gauge-legend__body">
        <div className="gauge-track">
          {BANDS.map((b) => (
            <div
              key={b.label}
              className="gauge-band"
              style={{ height: `${b.to - b.from}%`, background: b.color }}
            />
          ))}
          {[100, 75, 55, 35, 0].map((tick) => (
            <div key={tick} className="gauge-tick" style={{ bottom: `${tick}%` }}>
              <span>{tick}</span>
            </div>
          ))}
        </div>
        <ul className="gauge-list">
          {BANDS.map((b) => (
            <li key={b.label}>
              <span className="gauge-dot" style={{ background: b.color }} />
              <span className="gauge-label">{b.label}</span>
              <span className="gauge-range">{b.range}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
