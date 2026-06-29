import { useState, useEffect } from 'react'
import { weatherService } from '../services/weatherService'

export default function CurrentWeather({ city, coords, unit, onError }) {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true)
      try {
        const data = await weatherService.getCurrentWeather(city, coords?.lat, coords?.lon)
        setWeather(data)
        onError(null)
      } catch (error) {
        onError(error.response?.data?.message || 'Failed to fetch weather')
      } finally {
        setLoading(false)
      }
    }

    if (city || coords) {
      fetchWeather()
    }
  }, [city, coords, onError])

  if (loading) {
    return <div className="bg-white/10 backdrop-blur rounded-lg p-6 text-white animate-pulse">Loading...</div>
  }

  if (!weather) {
    return <div className="bg-white/10 backdrop-blur rounded-lg p-6 text-white">Enter a city to see weather</div>
  }

  const temp = unit === 'F' ? (weather.main.temp * 9/5) + 32 : weather.main.temp

  return (
    <div className="bg-white/10 backdrop-blur rounded-lg p-6 text-white">
      <h2 className="text-2xl font-bold mb-4">{weather.name}, {weather.sys?.country}</h2>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-6xl font-bold">{Math.round(temp)}°{unit}</p>
          <p className="text-xl capitalize">{weather.weather[0]?.description}</p>
        </div>
        <div className="text-6xl">
          {weather.weather[0]?.main === 'Clear' ? '☀️' : 
           weather.weather[0]?.main === 'Clouds' ? '☁️' :
           weather.weather[0]?.main === 'Rain' ? '🌧️' :
           weather.weather[0]?.main === 'Snow' ? '❄️' : '🌤️'}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 mt-6">
        <div>
          <p className="text-white/70">Humidity</p>
          <p className="text-2xl font-semibold">{weather.main.humidity}%</p>
        </div>
        <div>
          <p className="text-white/70">Wind Speed</p>
          <p className="text-2xl font-semibold">{weather.wind.speed} m/s</p>
        </div>
        <div>
          <p className="text-white/70">Pressure</p>
          <p className="text-2xl font-semibold">{weather.main.pressure} hPa</p>
        </div>
        <div>
          <p className="text-white/70">Feels Like</p>
          <p className="text-2xl font-semibold">{Math.round(weather.main.feels_like)}°{unit}</p>
        </div>
      </div>
    </div>
  )
}
