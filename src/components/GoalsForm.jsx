import { memo, useEffect, useState } from 'react'

function GoalsFormComponent({ objetivos, onSave }) {
  const [form, setForm] = useState(objetivos)

  useEffect(() => {
    setForm(objetivos)
  }, [objetivos])

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: Number(value) || 0 }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSave(form)
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid">
        <label>
          Objetivo km semanales
          <input
            type="number"
            min="1"
            name="kmSemanales"
            value={form.kmSemanales}
            onChange={updateField}
          />
        </label>
        <label>
          Objetivo sesiones de fuerza
          <input
            type="number"
            min="1"
            name="fuerzaSemanal"
            value={form.fuerzaSemanal}
            onChange={updateField}
          />
        </label>
      </div>
      <button type="submit">Guardar objetivos</button>
    </form>
  )
}

export const GoalsForm = memo(GoalsFormComponent)
