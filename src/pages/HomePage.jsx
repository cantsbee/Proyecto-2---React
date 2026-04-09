import { useTrainingData } from '../hooks/useTrainingData.js'
import { useWeather } from '../hooks/useWeather.js'
import { Panel } from '../components/Panel.jsx'
import { SummaryCards } from '../components/SummaryCards.jsx'

export function HomePage() {
  const { sesiones, objetivos } = useTrainingData()
  const { data, loading, error } = useWeather()

  return (
    <>
      <Panel title="Resumen semanal">
        <SummaryCards sesiones={sesiones} />
      </Panel>

      <Panel title="Objetivos">
        <p>
          Running: {objetivos.kmSemanales} km / Fuerza: {objetivos.fuerzaSemanal} sesiones
        </p>
      </Panel>

      <Panel title="Clima actual (Medellin)">
        {loading ? <p>Cargando clima...</p> : null}
        {error ? <p>{error}</p> : null}
        {!loading && !error && data ? (
          <ul className="weather-list">
            <li>Temperatura: {data.temperature_2m} C</li>
            <li>Precipitacion: {data.precipitation} mm</li>
            <li>Viento: {data.wind_speed_10m} km/h</li>
          </ul>
        ) : null}
      </Panel>
    </>
  )
}
