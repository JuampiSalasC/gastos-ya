
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="nav">
      <div className="nav-brand">Gastos YA</div>
      <div className="nav-links">
        <NavLink to="/" className="nav-link">Inicio</NavLink>
        <NavLink to="/expenses" className="nav-link">Gastos</NavLink>
        <NavLink to="/add" className="nav-link">Agregar</NavLink>
      </div>
    </nav>
  );
}
