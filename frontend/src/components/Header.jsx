import { Link, NavLink } from "react-router-dom";

const navLinkClass = ({ isActive }) =>
  `text-[0.82rem] font-semibold no-underline transition-colors hover:text-brand-dark active:text-brand-dark sm:text-sm ${
    isActive ? "text-brand-dark" : "text-muted"
  }`;

export default function Header() {
  return (
    <header className="sticky top-0 z-20 flex w-full flex-col items-start justify-between gap-3 border-b border-line/80 bg-white/95 px-5 py-3.5 backdrop-blur-xl sm:flex-row sm:items-center sm:gap-6 sm:px-8 lg:px-16">
      <Link
        aria-label="TEDxGranada, ir al inicio"
        className="inline-flex items-baseline gap-0.5 whitespace-nowrap text-[1.65rem] font-extrabold leading-none tracking-[-0.07em] text-ink no-underline"
        to="/"
      >
        <span className="text-brand">TEDx</span>
        <span className="font-bold">Granada</span>
      </Link>
      <nav
        aria-label="Navegación principal"
        className="flex w-full items-center justify-between gap-2 sm:w-auto sm:gap-6"
      >
        <NavLink className={navLinkClass} end to="/">
          Inicio
        </NavLink>
        <NavLink className={navLinkClass} to="/events">
          Eventos
        </NavLink>
        <NavLink className={navLinkClass} to="/posts">
          Blog
        </NavLink>
        <Link
          className="rounded-md bg-brand px-2.5 py-2 text-[0.7rem] font-bold text-white no-underline shadow-[var(--shadow-cta)] transition-colors hover:bg-brand-dark active:bg-brand-dark sm:px-4 sm:text-sm"
          to="/events/new"
        >
          Crear evento
        </Link>
      </nav>
    </header>
  );
}