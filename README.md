# 🌤️ Weather Dashboard

A full-stack weather application that fetches real-time weather data from OpenWeatherMap API. Built with React, Express.js, and Node.js.

## Features

- ✅ Real-time weather display (temperature, humidity, wind speed, pressure)
- ✅ 5-day weather forecast
- ✅ Search weather by city name or coordinates
- ✅ Toggle between Celsius and Fahrenheit
- ✅ Air quality index (AQI) display
- ✅ Weather alerts and warnings
- ✅ Responsive mobile-friendly design
- ✅ API response caching to reduce calls
- ✅ Error handling and loading states
- ✅ Docker support for easy deployment

## Tech Stack

### Frontend
- React 18 - UI framework
- Tailwind CSS - Styling
- Axios - HTTP client
- Vite - Build tool

### Backend
- Express.js - Web framework
- Node.js - Runtime
- Axios - HTTP requests
- Dotenv - Environment variables
- Cors - Cross-Origin Resource Sharing
- Node-cache - In-memory caching

### External API
- OpenWeatherMap API - Weather data (free tier: 1000 calls/day)

## Quick Start

### Prerequisites
- Node.js >= 16.x
- OpenWeatherMap API key (free at https://openweathermap.org/api)

### Installation

```bash
# Clone repository
git clone https://github.com/manasvishetty327/weather-dashboard.git
cd weather-dashboard

# Setup Backend
cd server
npm install
cp .env.example .env
# Edit .env and add your OpenWeatherMap API key
npm start

# In another terminal, Setup Frontend
cd client
npm install
cp .env.example .env
npm run dev
```

Frontend: http://localhost:5173
Backend: http://localhost:5000

## Docker Setup

```bash
# At root directory
cp .env.example .env
# Edit .env and add your API key
docker-compose up --build
```

Access at:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## Kubernetes Deployment

```bash
# Edit k8s/secrets.yaml with your API key
kubectl apply -f k8s/

# Check status
kubectl get pods -n weather
kubectl get svc -n weather
```

## API Endpoints

```
GET /api/weather/current?city=London
GET /api/weather/current?lat=51.5074&lon=-0.1278
GET /api/weather/forecast?city=London
GET /api/weather/air-quality?lat=51.5074&lon=-0.1278
GET /api/weather/alerts?lat=51.5074&lon=-0.1278
GET /api/weather/geocode?q=London
```

## Project Structure

```
weather-dashboard/
├── server/                 # Express backend
│   ├── src/
│   │   ├── routes/weather.js
│   │   ├── controllers/weatherController.js
│   │   ├── middleware/errorHandler.js
│   │   ├── utils/cache.js
│   │   ├── config/openweather.js
│   │   └── app.js
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   ├── Dockerfile
│   └── .dockerignore
│
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── .env.example
│   ├── Dockerfile
│   └── .dockerignore
│
├── k8s/                    # Kubernetes manifests
│   ├── namespace.yaml
│   ├── configmap.yaml
│   ├── secrets.yaml
│   ├── backend-deployment.yaml
│   ├── backend-service.yaml
│   ├── frontend-deployment.yaml
│   └── frontend-service.yaml
│
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

## License

MIT License
