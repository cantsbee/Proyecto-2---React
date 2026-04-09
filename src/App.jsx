import { Navigate, Route, Routes } from 'react-router-dom'
import { NavBar } from './components/NavBar.jsx'
import './App.css'
import { HomePage } from './pages/HomePage.jsx'
import { SessionsPage } from './pages/SessionsPage.jsx'
import { SettingsPage } from './pages/SettingsPage.jsx'

function App() {
  return (
    <main className="app">
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/sesiones" element={<SessionsPage />} />
        <Route path="/configuracion" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
  )
}

export default App
