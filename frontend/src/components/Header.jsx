import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="app-header">
      <h1>TEDxGranada</h1>
      <nav aria-label="Navegación principal" className="app-nav">
        <Link to="/">Eventos</Link>
        <Link to="/events/new">Crear evento</Link>
        <Link to="/posts">Publicaciones</Link>
      </nav>
    </header>
  );
}