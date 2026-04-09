import { memo } from 'react'
import { NavLink } from 'react-router-dom'

function NavBarComponent() {
  const getClassName = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')

  return (
    <header className="topbar">
      <h1>Runner + Fuerza</h1>
      <nav>
        <NavLink className={getClassName} to="/">
          Inicio
        </NavLink>
        <NavLink className={getClassName} to="/sesiones">
          Sesiones
        </NavLink>
        <NavLink className={getClassName} to="/configuracion">
          Configuracion
        </NavLink>
      </nav>
    </header>
  )
}

export const NavBar = memo(NavBarComponent)
