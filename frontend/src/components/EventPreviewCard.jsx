import { Link } from "react-router-dom";

function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? null
    : new Intl.DateTimeFormat("es-ES", { dateStyle: "long" }).format(date);
}

function EventPreviewCard({
  eventId,
  nombre,
  slug,
  imagenPortada,
  tipo,
  anio,
  tematica,
  fecha,
  lugar,
}) {
  return (
    <li className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-line/80 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-card">
      <Link
        aria-label={`Ver evento ${nombre}`}
        className="flex h-full flex-col text-ink no-underline focus-visible:outline-offset-[-3px]"
        to={`/events/${slug || eventId}`}
      >
        {imagenPortada ? (
          <img
            alt={`Imagen de ${nombre}`}
            className="aspect-[16/9] w-full bg-soft object-cover"
            loading="lazy"
            src={imagenPortada}
          />
        ) : (
          <div className="grid aspect-[16/9] place-items-center bg-gradient-to-br from-ink to-brand text-xl font-extrabold text-white">
            TEDxGranada
          </div>
        )}
        <div className="flex flex-1 flex-col p-5">
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.08em] text-brand-dark">
            {tipo || "Evento TEDx"}
            {anio ? ` · ${anio}` : ""}
          </p>
          <h3 className="m-0 text-xl font-extrabold leading-tight tracking-[-0.035em]">
            {nombre}
          </h3>
          {tematica && (
            <p className="mb-0 mt-2 text-sm text-muted">{tematica}</p>
          )}
          <p className="mb-0 mt-auto pt-5 text-sm font-bold text-brand-dark">
            {formatDate(fecha) || lugar?.ciudad || "Ver edición"}
            <span aria-hidden="true" className="ml-2">
              ↗
            </span>
          </p>
        </div>
      </Link>
    </li>
  );
}

export default EventPreviewCard;
