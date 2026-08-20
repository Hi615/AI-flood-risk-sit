import React, { useState, useMemo } from 'react'
import riskData from './data/flood_risk_data.json'
import RiskMap from './components/RiskMap.jsx'
import GaugeLegend from './components/GaugeLegend.jsx'
import DistrictList from './components/DistrictList.jsx'
import DetailPanel from './components/DetailPanel.jsx'
import ModelFooter from './components/ModelFooter.jsx'
import './App.css'

export default function App() {
  const districts = riskData.districts
  const [selectedId, setSelectedId] = useState(districts[0].district)

  const sorted = useMemo(
    () => [...districts].sort((a, b) => b.risk_score - a.risk_score),
    [districts]
  )
  const selected = districts.find((d) => d.district === selectedId) || districts[0]

  const severeCount = districts.filter((d) => d.risk_category === 'Severe').length
  const highCount = districts.filter((d) => d.risk_category === 'High').length

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-left">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20">
                <path d="M12 2C12 2 5 11 5 15.5C5 19.09 8.13 22 12 22C15.87 22 19 19.09 19 15.5C19 11 12 2 12 2Z"
                  fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
              </svg>
            </span>
            <div>
              <h1>FloodSight</h1>
              <p className="brand-sub">AI Flood Risk &amp; Vulnerability Mapping — Odisha</p>
            </div>
          </div>
        </div>
        <div className="topbar-right">
          <div className="stat-chip stat-chip--severe">
            <span className="stat-num">{severeCount}</span>
            <span className="stat-label">Severe-risk districts</span>
          </div>
          <div className="stat-chip stat-chip--high">
            <span className="stat-num">{highCount}</span>
            <span className="stat-label">High-risk districts</span>
          </div>
          <div className="stat-chip">
            <span className="stat-num">{districts.length}</span>
            <span className="stat-label">Districts monitored</span>
          </div>
        </div>
      </header>

      <main className="layout">
        <section className="map-pane">
          <RiskMap districts={districts} selectedId={selectedId} onSelect={setSelectedId} />
          <GaugeLegend />
        </section>

        <aside className="side-pane">
          <DetailPanel district={selected} />
          <DistrictList
            districts={sorted}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </aside>
      </main>

      <ModelFooter info={riskData.model_info} importances={riskData.feature_importances} />
    </div>
  )
}
