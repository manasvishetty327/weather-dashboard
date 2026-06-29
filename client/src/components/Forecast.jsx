import { useState, useEffect } from 'react'
import { weatherService } from '../services/weatherService'

export default function Forecast({ city, coords, unit, onError }) {
  const [forecast, setForecast] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchForecast = async () => {
      setLoading(true)
      try {
        const data = await weatherService.getForecast(city, coords?.lat, coords?.lon)
        setForecast(data)
      } catch (error) {
        console.error('Forecast error:', error)
      } finally {
        setLoading(false)
      }
    }

    if (city || coords) {
      fetchForecast()
    }
  }, [city, coords])

  if (loading || !forecast) return null

  const dailyForecasts = {}
  forecast.list?.forEach((item) => {
    const date = new Date(item.dt * 1000).toLocaleDateString()
    if (!dailyForecasts[date]) {
      dailyForecasts[date] = item
    }
  })

  return (
    <div className="bg-white/10 backdrop-blur rounded-lg p-6 text-white">
      <h3 className="text-2xl font-bold mb-4">5-Day Forecast</h3>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {Object.entries(dailyForecasts).slice(0, 5).map(([date, item]) => {
          const temp = unit === 'F' ? (item.main.temp * 9/5) + 32 : item.main.temp
          return (
            <div key={date} className="bg-white/5 rounded-lg p-4 text-center">
              <p className="text-sm text-white/70 mb-2">{date}</p>
              <p className="text-3xl mb-2">
                {item.weather[0]?.main === 'Clear' ? '☀️' : 
                 item.weather[0]?.main === 'Clouds' ? '☁️' :
                 item.weather[0]?.main === 'Rain' ? '🌧️' : '🌤️'}
              </p>
              <p className="text-xl font-semibold">{Math.round(temp)}°{unit}</p>
              <p className="text-sm text-white/70 capitalize">{item.weather[0]?.description}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
