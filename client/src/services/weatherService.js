import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

const api = axios.create({
  baseURL: `${API_BASE_URL}/api/weather`,
  timeout: 10000,
})

export const weatherService = {
  getCurrentWeather: async (city, lat, lon) => {
    try {
      let params = {}
      if (city) {
        params.city = city
      } else if (lat && lon) {
        params.lat = lat
        params.lon = lon
      }
      const response = await api.get('/current', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },

  getForecast: async (city, lat, lon) => {
    try {
      let params = {}
      if (city) {
        params.city = city
      } else if (lat && lon) {
        params.lat = lat
        params.lon = lon
      }
      const response = await api.get('/forecast', { params })
      return response.data
    } catch (error) {
      throw error
    }
  },

  getAirQuality: async (lat, lon) => {
    try {
      const response = await api.get('/air-quality', {
        params: { lat, lon },
      })
      return response.data
    } catch (error) {
      throw error
    }
  },

  getAlerts: async (lat, lon) => {
    try {
      const response = await api.get('/alerts', {
        params: { lat, lon },
      })
      return response.data
    } catch (error) {
      throw error
    }
  },

  geocodeCity: async (city) => {
    try {
      const response = await api.get('/geocode', {
        params: { q: city },
      })
      return response.data
    } catch (error) {
      throw error
    }
  },
}
