"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, MapPin, Eye, Wind, Droplets, Thermometer, Gauge, Sun, Cloud } from "lucide-react"

interface WeatherData {
  temperature: number
  description: string
  humidity: number
  windSpeed: number
  visibility: number
  city: string
  weatherCode: number
  feelsLike: number
  pressure: number
  uvIndex: number
  cloudCover: number
  windDirection: number
  dewPoint: number
}

export default function WeatherApp() {
  // Esta es la versión móvil/Expo de la aplicación
  // Para la versión web, ver app/web-page.tsx
  const [city, setCity] = useState("")
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const getWeatherDescription = (weatherCode: number): string => {
    const weatherCodes: { [key: number]: string } = {
      0: "Cielo despejado",
      1: "Principalmente despejado",
      2: "Parcialmente nublado",
      3: "Nublado",
      45: "Niebla",
      48: "Niebla con escarcha",
      51: "Llovizna ligera",
      53: "Llovizna moderada",
      55: "Llovizna intensa",
      61: "Lluvia ligera",
      63: "Lluvia moderada",
      65: "Lluvia intensa",
      71: "Nieve ligera",
      73: "Nieve moderada",
      75: "Nieve intensa",
      80: "Chubascos ligeros",
      81: "Chubascos moderados",
      82: "Chubascos intensos",
      95: "Tormenta",
      96: "Tormenta con granizo ligero",
      99: "Tormenta con granizo intenso",
    }
    return weatherCodes[weatherCode] || "Condición desconocida"
  }

  const getWeatherColors = (weatherCode: number) => {
    if (weatherCode === 0 || weatherCode === 1) {
      // Soleado/Despejado - Amarillo
      return {
        background: "bg-gradient-to-br from-yellow-200 to-orange-300",
        cardBg: "bg-gradient-to-br from-yellow-50/90 to-orange-50/90",
        textPrimary: "text-yellow-800",
        accent: "text-yellow-700",
      }
    } else if (weatherCode >= 2 && weatherCode <= 3) {
      // Nublado - Gris
      return {
        background: "bg-gradient-to-br from-gray-300 to-slate-400",
        cardBg: "bg-gradient-to-br from-gray-50/90 to-slate-50/90",
        textPrimary: "text-gray-800",
        accent: "text-gray-700",
      }
    } else if (weatherCode >= 51 && weatherCode <= 82) {
      // Lluvia - Azul
      return {
        background: "bg-gradient-to-br from-blue-300 to-cyan-400",
        cardBg: "bg-gradient-to-br from-blue-50/90 to-cyan-50/90",
        textPrimary: "text-blue-800",
        accent: "text-blue-700",
      }
    } else if (weatherCode >= 71 && weatherCode <= 75) {
      // Nieve - Blanco/Azul claro
      return {
        background: "bg-gradient-to-br from-slate-200 to-blue-200",
        cardBg: "bg-gradient-to-br from-white/90 to-blue-50/90",
        textPrimary: "text-slate-800",
        accent: "text-slate-700",
      }
    } else if (weatherCode >= 95 && weatherCode <= 99) {
      // Tormenta - Púrpura/Gris oscuro
      return {
        background: "bg-gradient-to-br from-purple-300 to-gray-500",
        cardBg: "bg-gradient-to-br from-purple-50/90 to-gray-100/90",
        textPrimary: "text-purple-800",
        accent: "text-purple-700",
      }
    } else {
      // Por defecto - Verde/Azul original
      return {
        background: "bg-gradient-to-br from-blue-50 to-emerald-50",
        cardBg: "bg-gradient-to-br from-primary/5 to-accent/5",
        textPrimary: "text-primary",
        accent: "text-primary",
      }
    }
  }

  const getWindDirection = (degrees: number): string => {
    const directions = [
      "N",
      "NNE",
      "NE",
      "ENE",
      "E",
      "ESE",
      "SE",
      "SSE",
      "S",
      "SSW",
      "SW",
      "WSW",
      "W",
      "WNW",
      "NW",
      "NNW",
    ]
    const index = Math.round(degrees / 22.5) % 16
    return directions[index]
  }

  const getUVLevel = (uvIndex: number): string => {
    if (uvIndex <= 2) return "Bajo"
    if (uvIndex <= 5) return "Moderado"
    if (uvIndex <= 7) return "Alto"
    if (uvIndex <= 10) return "Muy Alto"
    return "Extremo"
  }

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError("Por favor ingresa el nombre de una ciudad")
      return
    }

    setLoading(true)
    setError("")
    setWeather(null)

    try {
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=es&format=json`,
      )

      if (!geoResponse.ok) {
        throw new Error("Error al buscar la ciudad")
      }

      const geoData = await geoResponse.json()

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error("Ciudad no encontrada. Verifica el nombre e intenta nuevamente.")
      }

      const { latitude, longitude, name, country } = geoData.results[0]

      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m,visibility,surface_pressure,apparent_temperature,uv_index,cloud_cover,dew_point_2m&timezone=auto`,
      )

      if (!weatherResponse.ok) {
        throw new Error("Error al obtener datos del clima")
      }

      const weatherData = await weatherResponse.json()
      const current = weatherData.current

      setWeather({
        temperature: Math.round(current.temperature_2m),
        description: getWeatherDescription(current.weather_code),
        humidity: current.relative_humidity_2m,
        windSpeed: current.wind_speed_10m,
        visibility: current.visibility / 1000,
        city: `${name}, ${country}`,
        weatherCode: current.weather_code,
        feelsLike: Math.round(current.apparent_temperature),
        pressure: Math.round(current.surface_pressure),
        uvIndex: current.uv_index || 0,
        cloudCover: current.cloud_cover,
        windDirection: current.wind_direction_10m,
        dewPoint: Math.round(current.dew_point_2m),
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al obtener datos del clima")
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    fetchWeather()
  }

  const weatherColors = weather
    ? getWeatherColors(weather.weatherCode)
    : {
        background: "bg-gradient-to-br from-blue-50 to-emerald-50",
        cardBg: "bg-gradient-to-br from-primary/5 to-accent/5",
        textPrimary: "text-primary",
        accent: "text-primary",
      }

  return (
    <div className={`min-h-screen ${weatherColors.background} p-4 transition-all duration-500`}>
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="text-center pt-8 pb-4">
          <h1 className="text-4xl font-bold text-gray-800 mb-2 drop-shadow-sm">🌤️ Clima por Ciudad</h1>
          <p className="text-lg text-gray-700 drop-shadow-sm">Consulta el clima actual de cualquier ciudad del mundo</p>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <MapPin className={`h-6 w-6 ${weatherColors.accent}`} />
              Buscar Ciudad
            </CardTitle>
            <CardDescription className="text-base">
              Ingresa el nombre de la ciudad para consultar su clima
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                type="text"
                placeholder="Ej: Madrid, Barcelona, Ciudad de México..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full text-lg py-3"
              />
              <Button type="submit" className="w-full text-lg py-3" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Consultando...
                  </>
                ) : (
                  "🔍 Consultar Clima"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {error && (
          <Alert variant="destructive" className="shadow-lg">
            <AlertDescription className="text-base">{error}</AlertDescription>
          </Alert>
        )}

        {weather && (
          <div className="space-y-4">
            <Card className={`${weatherColors.cardBg} border-2 shadow-xl transition-all duration-500`}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <MapPin className={`h-6 w-6 ${weatherColors.accent}`} />
                  {weather.city}
                </CardTitle>
                <CardDescription className="text-xl font-medium">{weather.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-center py-6">
                  <div className="text-center">
                    <div className={`text-8xl font-bold ${weatherColors.textPrimary} mb-2`}>{weather.temperature}°</div>
                    <div className="text-lg text-muted-foreground mb-2">Celsius</div>
                    <div className="text-base text-muted-foreground">
                      Sensación térmica: <span className="font-semibold">{weather.feelsLike}°C</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="flex items-center gap-3 p-4 bg-card/70 rounded-xl backdrop-blur-sm shadow-sm">
                    <Droplets className="h-6 w-6 text-blue-500" />
                    <div>
                      <div className="text-sm text-muted-foreground">Humedad</div>
                      <div className="text-lg font-semibold">{weather.humidity}%</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-card/70 rounded-xl backdrop-blur-sm shadow-sm">
                    <Wind className="h-6 w-6 text-gray-500" />
                    <div>
                      <div className="text-sm text-muted-foreground">Viento</div>
                      <div className="text-lg font-semibold">{weather.windSpeed} km/h</div>
                      <div className="text-xs text-muted-foreground">{getWindDirection(weather.windDirection)}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-card/70 rounded-xl backdrop-blur-sm shadow-sm">
                    <Gauge className="h-6 w-6 text-green-500" />
                    <div>
                      <div className="text-sm text-muted-foreground">Presión</div>
                      <div className="text-lg font-semibold">{weather.pressure}</div>
                      <div className="text-xs text-muted-foreground">hPa</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-card/70 rounded-xl backdrop-blur-sm shadow-sm">
                    <Eye className="h-6 w-6 text-purple-500" />
                    <div>
                      <div className="text-sm text-muted-foreground">Visibilidad</div>
                      <div className="text-lg font-semibold">{weather.visibility.toFixed(1)} km</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-card/70 rounded-xl backdrop-blur-sm shadow-sm">
                    <Sun className="h-6 w-6 text-yellow-500" />
                    <div>
                      <div className="text-sm text-muted-foreground">Índice UV</div>
                      <div className="text-lg font-semibold">{weather.uvIndex}</div>
                      <div className="text-xs text-muted-foreground">{getUVLevel(weather.uvIndex)}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-card/70 rounded-xl backdrop-blur-sm shadow-sm">
                    <Cloud className="h-6 w-6 text-gray-400" />
                    <div>
                      <div className="text-sm text-muted-foreground">Nubosidad</div>
                      <div className="text-lg font-semibold">{weather.cloudCover}%</div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-muted/20">
                  <div className="flex items-center gap-3 p-4 bg-card/50 rounded-xl backdrop-blur-sm">
                    <Thermometer className="h-6 w-6 text-cyan-500" />
                    <div>
                      <div className="text-sm text-muted-foreground">Punto de rocío</div>
                      <div className="text-lg font-semibold">{weather.dewPoint}°C</div>
                      <div className="text-xs text-muted-foreground">Temperatura de condensación</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        <div className="text-center text-base text-gray-700 pt-6 drop-shadow-sm">
          📡 Datos proporcionados por Open-Meteo API
        </div>
      </div>
    </div>
  )
}
