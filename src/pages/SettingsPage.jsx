import { useMemo } from 'react'
import { Panel } from '../components/Panel.jsx'
import { GoalsForm } from '../components/GoalsForm.jsx'
import { useTrainingData } from '../hooks/useTrainingData.js'

function downloadFile(content, name, type) {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = name
  link.click()
  URL.revokeObjectURL(url)
}

export function SettingsPage() {
  const { sesiones, objetivos, actualizarObjetivos, importarDatos } = useTrainingData()

  const csv = useMemo(() => {
    const headers = [
      'id',
      'tipo',
      'fecha',
      'duracion',
      'distancia',
      'ejercicio',
      'series',
      'repeticiones',
      'carga',
      'notas',
    ]

    const rows = sesiones.map((sesion) =>
      headers
        .map((field) => {
          const value = String(sesion[field] ?? '').replaceAll('"', '""')
          return `"${value}"`
        })
        .join(',')
    )
    return [headers.join(','), ...rows].join('\n')
  }, [sesiones])

  const exportJson = () => {
    const payload = {
      version: 1,
      exportadoEn: new Date().toISOString(),
      objetivos,
      sesiones,
    }
    downloadFile(
      JSON.stringify(payload, null, 2),
      'running-fuerza-datos.json',
      'application/json'
    )
  }

  const exportCsv = () => {
    downloadFile(csv, 'running-fuerza-sesiones.csv', 'text/csv;charset=utf-8;')
  }

  const importJson = (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result))
        if (!Array.isArray(data.sesiones)) throw new Error('Archivo invalido')
        importarDatos(data)
      } catch {
        window.alert('No se pudo importar el archivo')
      } finally {
        event.target.value = ''
      }
    }
    reader.readAsText(file)
  }

  return (
    <>
      <Panel title="Objetivos">
        <GoalsForm objetivos={objetivos} onSave={actualizarObjetivos} />
      </Panel>

      <Panel title="Datos">
        <div className="acciones">
          <button type="button" onClick={exportJson}>
            Exportar JSON
          </button>
          <button type="button" onClick={exportCsv}>
            Exportar CSV
          </button>
          <label className="importar">
            Importar JSON
            <input type="file" accept="application/json" onChange={importJson} />
          </label>
        </div>
      </Panel>
    </>
  )
}
