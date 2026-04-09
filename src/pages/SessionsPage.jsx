import { useCallback, useMemo, useState } from 'react'
import { Panel } from '../components/Panel.jsx'
import { SessionForm } from '../components/SessionForm.jsx'
import { SessionList } from '../components/SessionList.jsx'
import { useTrainingData } from '../hooks/useTrainingData.js'

export function SessionsPage() {
  const { sesiones, agregarSesion, eliminarSesion } = useTrainingData()
  const [filtroTipo, setFiltroTipo] = useState('todos')

  const sesionesFiltradas = useMemo(() => {
    if (filtroTipo === 'todos') return sesiones
    return sesiones.filter((item) => item.tipo === filtroTipo)
  }, [sesiones, filtroTipo])

  const handleAdd = useCallback(
    (payload) => {
      agregarSesion(payload)
    },
    [agregarSesion]
  )

  const handleDelete = useCallback(
    (id) => {
      eliminarSesion(id)
    },
    [eliminarSesion]
  )

  return (
    <>
      <Panel title="Nueva sesion">
        <SessionForm onSubmit={handleAdd} />
      </Panel>

      <Panel title="Historial de sesiones">
        <label>
          Filtro por tipo
          <select value={filtroTipo} onChange={(e) => setFiltroTipo(e.target.value)}>
            <option value="todos">Todos</option>
            <option value="running">Running</option>
            <option value="fuerza">Fuerza</option>
          </select>
        </label>
        <SessionList sesiones={sesionesFiltradas} onDelete={handleDelete} />
      </Panel>
    </>
  )
}
