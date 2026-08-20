import React from 'react'
import './DistrictList.css'

const RISK_COLORS = {
  Low: '#35c98f',
  Moderate: '#e8c14a',
  High: '#e8863a',
  Severe: '#e04f4f',
}

export default function DistrictList({ districts, selectedId, onSelect }) {
  return (
    <div className="district-list">
      <div className="district-list__header">
        <span>DISTRICTS — RANKED BY RISK</span>
        <span>{districts.length}</span>
      </div>
      <ul>
        {districts.map((d, i) => (
          <li key={d.district}>
            <button
              className={`district-row ${d.district === selectedId ? 'is-selected' : ''}`}
              onClick={() => onSelect(d.district)}
              aria-pressed={d.district === selectedId}
            >
              <span className="district-row__rank">{String(i + 1).padStart(2, '0')}</span>
              <span
                className="district-row__dot"
                style={{ background: RISK_COLORS[d.risk_category] }}
              />
              <span className="district-row__name">{d.district}</span>
              <span className="district-row__score">{d.risk_score}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
