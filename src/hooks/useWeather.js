import { useEffect, useState } from 'react'

export function useWeather() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function fetchWeather() {
      try {
        setLoading(true)
        setError('')
        const response = await fetch(
          'https://api.open-meteo.com/v1/forecast?latitude=6.24&longitude=-75.58&current=temperature_2m,precipitation,wind_speed_10m'
        )
        if (!response.ok) throw new Error('No se pudo consultar clima')
        const json = await response.json()
        if (!cancelled) setData(json.current)
      } catch {
        if (!cancelled) setError('No fue posible cargar el clima')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchWeather()

    return () => {
      cancelled = true
    }
  }, [])

  return { data, loading, error }
}
