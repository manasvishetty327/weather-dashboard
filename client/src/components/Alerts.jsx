import { useState, useEffect } from 'react'
import { weatherService } from '../services/weatherService'

export default function Alerts({ coords }) {
  const [alerts, setAlerts] = useState([])

  useEffect(() => {
    const fetchAlerts = async () => {
      if (!coords?.lat || !coords?.lon) return

      try {
        const data = await weatherService.getAlerts(coords.lat, coords.lon)
        setAlerts(data.alerts || [])
      } catch (error) {
        console.error('Alerts error:', error)
      }
    }

    fetchAlerts()
  }, [coords])

  if (alerts.length === 0) return null

  return (
    <div className="mt-6 bg-red-500/20 backdrop-blur rounded-lg p-6 border border-red-500/50 text-white">
      <h3 className="text-xl font-bold mb-4">⚠️ Weather Alerts</h3>
      <div className="space-y-3">
        {alerts.map((alert, idx) => (
          <div key={idx} className="bg-red-500/10 rounded p-3">
            <p className="font-semibold">{alert.event}</p>
            <p className="text-sm text-white/70 mt-1">{alert.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
