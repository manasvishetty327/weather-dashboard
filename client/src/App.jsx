import { useState, useEffect } from 'react'
import SearchBar from './components/SearchBar'
import CurrentWeather from './components/CurrentWeather'
import Forecast from './components/Forecast'
import AirQuality from './components/AirQuality'
import Alerts from './components/Alerts'

function App() {
  const [city, setCity] = useState('London')
  const [coords, setCoords] = useState(null)
  const [unit, setUnit] = useState('C')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCoords({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          })
        },
        (err) => console.log('Location access denied')
      )
    }
  }, [])

  const handleSearch = (searchCity) => {
    setCity(searchCity)
    setCoords(null)
    setError(null)
  }

  const toggleUnit = () => {
    setUnit(unit === 'C' ? 'F' : 'C')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-500 to-purple-600 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
            🌤️ Weather Dashboard
          </h1>
          <button
            onClick={toggleUnit}
            className="px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg font-semibold transition"
          >
            °{unit}
          </button>
        </div>

        <SearchBar onSearch={handleSearch} />

        {error && (
          <div className="bg-red-500/80 text-white p-4 rounded-lg mb-4">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <CurrentWeather city={city} coords={coords} unit={unit} onError={setError} />
          </div>
          <div>
            <AirQuality coords={coords} onError={setError} />
          </div>
        </div>

        <Forecast city={city} coords={coords} unit={unit} onError={setError} />

        <Alerts coords={coords} />
      </div>
    </div>
  )
}

export default App
