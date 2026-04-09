import { memo, useMemo } from 'react'

function SummaryCardsComponent({ sesiones }) {
  const resumen = useMemo(() => {
    const hoy = new Date()
    hoy.setHours(23, 59, 59, 999)
    const inicio = new Date(hoy)
    inicio.setDate(hoy.getDate() - 6)
    inicio.setHours(0, 0, 0, 0)

    const semana = sesiones.filter((s) => new Date(s.fecha) >= inicio)
    const running = semana.filter((s) => s.tipo === 'running')
    const fuerza = semana.filter((s) => s.tipo === 'fuerza')

    const km = running.reduce((acc, s) => acc + (Number(s.distancia) || 0), 0)
    const minutos = semana.reduce((acc, s) => acc + (Number(s.duracion) || 0), 0)

    return {
      sesiones: semana.length,
      km: km.toFixed(1),
      minutos,
      fuerza: fuerza.length,
    }
  }, [sesiones])

  return (
    <div className="cards">
      <article>
        <strong>{resumen.sesiones}</strong>
        <span>Sesiones / 7 dias</span>
      </article>
      <article>
        <strong>{resumen.km} km</strong>
        <span>Distancia total</span>
      </article>
      <article>
        <strong>{resumen.minutos} min</strong>
        <span>Tiempo total</span>
      </article>
      <article>
        <strong>{resumen.fuerza}</strong>
        <span>Sesiones de fuerza</span>
      </article>
    </div>
  )
}

export const SummaryCards = memo(SummaryCardsComponent)
