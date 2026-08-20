import React from 'react'
import { MapContainer, TileLayer, CircleMarker, Tooltip, useMap } from 'react-leaflet'

const RISK_COLORS = {
  Low: '#35c98f',
  Moderate: '#e8c14a',
  High: '#e8863a',
  Severe: '#e04f4f',
}

function radiusFor(score) {
  return 8 + (score / 100) * 16
}

function FlyToSelected({ district }) {
  const map = useMap()
  React.useEffect(() => {
    if (district) {
      map.flyTo([district.lat, district.lon], 8, { duration: 0.6 })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [district?.district])
  return null
}

export default function RiskMap({ districts, selectedId, onSelect }) {
  const selected = districts.find((d) => d.district === selectedId)

  return (
    <MapContainer
      center={[20.5, 84.8]}
      zoom={7}
      scrollWheelZoom
      style={{ height: '100%', width: '100%', background: 'var(--ink)' }}
      attributionControl={false}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; OpenStreetMap &copy; CARTO'
      />
      <FlyToSelected district={selected} />
      {districts.map((d) => {
        const isSelected = d.district === selectedId
        return (
          <CircleMarker
            key={d.district}
            center={[d.lat, d.lon]}
            radius={radiusFor(d.risk_score)}
            pathOptions={{
              color: isSelected ? '#eaf2fa' : RISK_COLORS[d.risk_category],
              weight: isSelected ? 2.5 : 1,
              fillColor: RISK_COLORS[d.risk_category],
              fillOpacity: isSelected ? 0.9 : 0.65,
            }}
            eventHandlers={{ click: () => onSelect(d.district) }}
          >
            <Tooltip direction="top" offset={[0, -4]} opacity={1}>
              <div style={{ fontFamily: 'Inter, sans-serif' }}>
                <strong>{d.district}</strong>
                <br />
                Risk score: {d.risk_score} ({d.risk_category})
              </div>
            </Tooltip>
          </CircleMarker>
        )
      })}
    </MapContainer>
  )
}
