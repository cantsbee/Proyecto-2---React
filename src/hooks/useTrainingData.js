import { useContext } from 'react'
import { TrainingContext } from '../context/TrainingContext.jsx'

export function useTrainingData() {
  const context = useContext(TrainingContext)
  if (!context) {
    throw new Error('useTrainingData debe usarse dentro de TrainingProvider')
  }
  return context
}
