import { memo } from 'react'

function SessionListComponent({ sesiones, onDelete }) {
  if (sesiones.length === 0) {
    return <p className="vacio">No hay sesiones registradas.</p>
  }

  return (
    <ul className="lista">
      {sesiones.map((sesion) => (
        <li key={sesion.id}>
          <div>
            <strong>{sesion.tipo === 'running' ? 'Running' : 'Fuerza'}</strong>
            <span>{sesion.fecha}</span>
          </div>
          <p>
            {sesion.tipo === 'running'
              ? `${sesion.distancia} km en ${sesion.duracion} min`
              : `${sesion.ejercicio} ${sesion.series || '-'}x${
                  sesion.repeticiones || '-'
                } (${sesion.carga || 0} kg)`}
          </p>
          {sesion.notas ? <small>{sesion.notas}</small> : null}
          <button type="button" onClick={() => onDelete(sesion.id)}>
            Eliminar
          </button>
        </li>
      ))}
    </ul>
  )
}

export const SessionList = memo(SessionListComponent)
