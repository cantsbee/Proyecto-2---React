import { memo, useState } from 'react'

const initialForm = {
  tipo: 'running',
  fecha: '',
  duracion: '',
  distancia: '',
  ejercicio: '',
  series: '',
  repeticiones: '',
  carga: '',
  notas: '',
}

function SessionFormComponent({ onSubmit }) {
  const [form, setForm] = useState(initialForm)

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.fecha || !form.duracion) return
    if (form.tipo === 'running' && !form.distancia) return
    if (form.tipo === 'fuerza' && !form.ejercicio) return

    onSubmit({
      id: crypto.randomUUID(),
      ...form,
      creadoEn: new Date().toISOString(),
    })
    setForm(initialForm)
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid">
        <label>
          Tipo
          <select name="tipo" value={form.tipo} onChange={updateField}>
            <option value="running">Running</option>
            <option value="fuerza">Fuerza</option>
          </select>
        </label>

        <label>
          Fecha
          <input type="date" name="fecha" value={form.fecha} onChange={updateField} required />
        </label>

        <label>
          Duracion (min)
          <input
            type="number"
            name="duracion"
            value={form.duracion}
            onChange={updateField}
            min="1"
            required
          />
        </label>

        {form.tipo === 'running' ? (
          <label>
            Distancia (km)
            <input
              type="number"
              name="distancia"
              value={form.distancia}
              onChange={updateField}
              step="0.1"
              min="0"
              required
            />
          </label>
        ) : (
          <>
            <label>
              Ejercicio
              <input
                type="text"
                name="ejercicio"
                value={form.ejercicio}
                onChange={updateField}
                required
              />
            </label>
            <label>
              Series
              <input type="number" name="series" value={form.series} onChange={updateField} />
            </label>
            <label>
              Repeticiones
              <input
                type="number"
                name="repeticiones"
                value={form.repeticiones}
                onChange={updateField}
              />
            </label>
            <label>
              Carga (kg)
              <input type="number" name="carga" value={form.carga} onChange={updateField} />
            </label>
          </>
        )}
      </div>

      <label>
        Notas
        <textarea name="notas" value={form.notas} onChange={updateField} rows="3" />
      </label>

      <button type="submit">Guardar sesion</button>
    </form>
  )
}

export const SessionForm = memo(SessionFormComponent)
