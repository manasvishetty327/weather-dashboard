import { useState, useEffect } from 'react'
import { weatherService } from '../services/weatherService'

const AQI_LEVELS = {
  1: { label: 'Good', color: 'bg-green-500' },
  2: { label: 'Fair', color: 'bg-yellow-500' },
  3: { label: 'Moderate', color: 'bg-orange-500' },
  4: { label: 'Poor', color: 'bg-red-500' },
  5: { label: 'Very Poor', color: 'bg-purple-500' },
}

export default function AirQuality({ coords, onError }) {
  const [aqi, setAqi] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchAQI = async () => {
      if (!coords?.lat || !coords?.lon) return

      setLoading(true)
      try {
        const data = await weatherService.getAirQuality(coords.lat, coords.lon)
        setAqi(data.list?.[0])
      } catch (error) {
        console.error('AQI error:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAQI()
  }, [coords])

  if (!aqi) return null

  const aqiLevel = aqi.main?.aqi || 1
  const aqiInfo = AQI_LEVELS[aqiLevel]

  return (
    <div className="bg-white/10 backdrop-blur rounded-lg p-6 text-white">
      <h3 className="text-xl font-bold mb-4">Air Quality</h3>
      <div className={`${aqiInfo.color} rounded-lg p-4 text-center`}>
        <p className="text-2xl font-bold">{aqiInfo.label}</p>
        <p className="text-sm mt-1">AQI: {aqiLevel}/5</p>
      </div>
      {aqi.components && (
        <div className="mt-4 space-y-2 text-sm">
          <p>PM2.5: {Math.round(aqi.components.pm2_5)} μg/m³</p>
          <p>PM10: {Math.round(aqi.components.pm10)} μg/m³</p>
          <p>NO₂: {Math.round(aqi.components.no2)} μg/m³</p>
        </div>
      )}
    </div>
  )
}
