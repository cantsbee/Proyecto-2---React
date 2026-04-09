import { createContext, useCallback, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'entrenamientos-running-fuerza'
const GOALS_KEY = 'objetivos-running-fuerza'

export const TrainingContext = createContext(null)

const defaultGoals = {
  kmSemanales: 20,
  fuerzaSemanal: 3,
}

export function TrainingProvider({ children }) {
  const [sesiones, setSesiones] = useState([])
  const [objetivos, setObjetivos] = useState(defaultGoals)

  useEffect(() => {
    const data = localStorage.getItem(STORAGE_KEY)
    const goals = localStorage.getItem(GOALS_KEY)

    if (data) {
      try {
        setSesiones(JSON.parse(data))
      } catch {
        localStorage.removeItem(STORAGE_KEY)
      }
    }

    if (goals) {
      try {
        setObjetivos(JSON.parse(goals))
      } catch {
        localStorage.removeItem(GOALS_KEY)
      }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sesiones))
  }, [sesiones])

  useEffect(() => {
    localStorage.setItem(GOALS_KEY, JSON.stringify(objetivos))
  }, [objetivos])

  const agregarSesion = useCallback((nuevaSesion) => {
    setSesiones((prev) =>
      [nuevaSesion, ...prev].sort((a, b) => (a.fecha < b.fecha ? 1 : -1))
    )
  }, [])

  const eliminarSesion = useCallback((id) => {
    setSesiones((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const actualizarObjetivos = useCallback((value) => {
    setObjetivos(value)
  }, [])

  const importarDatos = useCallback((payload) => {
    setSesiones(Array.isArray(payload.sesiones) ? payload.sesiones : [])
    if (payload.objetivos) {
      setObjetivos({
        kmSemanales: Number(payload.objetivos.kmSemanales) || 0,
        fuerzaSemanal: Number(payload.objetivos.fuerzaSemanal) || 0,
      })
    }
  }, [])

  const contexto = useMemo(
    () => ({
      sesiones,
      objetivos,
      agregarSesion,
      eliminarSesion,
      actualizarObjetivos,
      importarDatos,
    }),
    [
      sesiones,
      objetivos,
      agregarSesion,
      eliminarSesion,
      actualizarObjetivos,
      importarDatos,
    ]
  )

  return <TrainingContext.Provider value={contexto}>{children}</TrainingContext.Provider>
}
