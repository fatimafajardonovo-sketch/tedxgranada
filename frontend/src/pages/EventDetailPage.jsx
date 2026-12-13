import { Link, useParams } from "react-router-dom";
import useEvents from "@/hooks/useEvents";
import usePageMetadata from "@/hooks/usePageMetadata";

function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? null
    : new Intl.DateTimeFormat("es-ES", { dateStyle: "long" }).format(date);
}

function getSafeExternalUrl(value) {
  if (!value) {
    return null;
  }

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:"
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

function EventDetailPage() {
  const { slug } = useParams();
  const { events, loading, error } = useEvents();
  const event = events.find(
    (item) => item.slug === slug || String(item._id) === slug,
  );
  usePageMetadata(
    event?.nombre || "Evento",
    event?.tematica ||
      "Descubre la historia, el programa y los detalles de las ediciones TEDxGranada.",
  );

  if (loading) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="rounded-lg border border-dashed border-line bg-white p-6 text-center text-muted" role="status">
          Cargando evento...
        </p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="rounded-lg border border-red-200 bg-white p-6 text-red-800" role="alert">
          No se pudo cargar el evento: {error}
        </p>
      </main>
    );
  }

  if (!event) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-brand-dark">
          Ediciones TEDxGranada
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink">
          No encontramos este evento
        </h1>
        <p className="mt-3 text-muted">
          Puede que el enlace haya cambiado o que el evento ya no esté disponible.
        </p>
        <Link className="mt-6 inline-flex font-bold text-brand-dark active:text-brand" to="/events">
          Volver a las ediciones
        </Link>
      </main>
    );
  }

  const ticketUrl = getSafeExternalUrl(event.urlEntradas);
  const mapUrl = getSafeExternalUrl(event.lugar?.mapaUrl);
  const program = [...(event.programa || [])].sort(
    (first, second) => (first.orden || 0) - (second.orden || 0),
  );

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      <nav aria-label="Ruta de navegación" className="mb-5 text-sm text-muted">
        <Link className="text-brand-dark no-underline hover:underline active:text-brand" to="/events">
          Ediciones
        </Link>
        <span aria-hidden="true" className="mx-2">/</span>
        <span>{event.nombre}</span>
      </nav>

      <article>
        <header className="relative isolate flex min-h-[22rem] items-end overflow-hidden rounded-2xl bg-ink shadow-card sm:min-h-[30rem]">
          {event.imagenPortada ? (
            <img
              alt={`Imagen de ${event.nombre}`}
              className="absolute inset-0 z-0 h-full w-full object-cover"
              fetchPriority="high"
              src={event.imagenPortada}
            />
          ) : (
            <div
              aria-hidden="true"
              className="absolute inset-0 z-0 grid place-items-center bg-gradient-to-br from-ink via-brand-dark to-ink text-4xl font-extrabold text-white"
            >
              TEDxGranada
            </div>
          )}
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/90 via-black/35 to-black/5" />
          <div className="relative z-20 max-w-4xl p-6 text-white sm:p-10">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.12em] text-rose-200">
              {event.tipo || "Edición TEDxGranada"}
              {event.anio ? ` · ${event.anio}` : ""}
              {event.estado ? ` · ${event.estado}` : ""}
            </p>
            <h1 className="m-0 text-4xl font-extrabold leading-[0.98] tracking-[-0.06em] sm:text-6xl">
              {event.nombre}
            </h1>
            {event.tematica && (
              <p className="mb-0 mt-4 max-w-2xl text-lg text-white/85 sm:text-xl">
                {event.tematica}
              </p>
            )}
          </div>
        </header>

        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="min-w-0">
            <section aria-labelledby="event-description-title">
              <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.12em] text-brand-dark">
                Sobre esta edición
              </p>
              <h2
                className="m-0 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
                id="event-description-title"
              >
                Una idea, muchas perspectivas
              </h2>
              <p className="mt-4 whitespace-pre-line text-base leading-8 text-muted">
                {event.descripcion}
              </p>
            </section>

            {program.length > 0 && (
              <section aria-labelledby="event-program-title" className="mt-10">
                <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.12em] text-brand-dark">
                  La jornada
                </p>
                <h2
                  className="m-0 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
                  id="event-program-title"
                >
                  Programa del evento
                </h2>
                <ol className="mt-5 space-y-3">
                  {program.map(
                    ({
                      orden,
                      titulo,
                      horaInicio,
                      duracionMinutos,
                      tipo,
                    }, index) => (
                      <li
                        className="grid gap-3 rounded-xl border border-line bg-white p-4 sm:grid-cols-[6rem_1fr] sm:p-5"
                        key={`${orden || index}-${titulo}`}
                      >
                        <div className="text-sm font-extrabold text-brand-dark">
                          {horaInicio || "En agenda"}
                          {duracionMinutos
                            ? ` · ${duracionMinutos} min`
                            : ""}
                        </div>
                        <div>
                          <p className="mb-1 text-xs font-bold uppercase tracking-wide text-muted">
                            {(tipo || "actividad").replaceAll("_", " ")}
                          </p>
                          <h3 className="m-0 text-lg font-bold text-ink">
                            {titulo}
                          </h3>
                        </div>
                      </li>
                    ),
                  )}
                </ol>
              </section>
            )}
          </div>

          <aside className="h-fit rounded-xl border border-line bg-white p-5 shadow-sm sm:p-6">
            <h2 className="m-0 text-lg font-extrabold text-ink">
              Información del evento
            </h2>
            <dl className="mt-5 space-y-4 text-sm">
              {event.fecha && (
                <div>
                  <dt className="font-bold text-muted">Fecha</dt>
                  <dd className="m-0 mt-1 text-ink">{formatDate(event.fecha)}</dd>
                </div>
              )}
              {event.horaInicio && (
                <div>
                  <dt className="font-bold text-muted">Hora</dt>
                  <dd className="m-0 mt-1 text-ink">{event.horaInicio}</dd>
                </div>
              )}
              {event.lugar?.nombre && (
                <div>
                  <dt className="font-bold text-muted">Lugar</dt>
                  <dd className="m-0 mt-1 text-ink">{event.lugar.nombre}</dd>
                  {event.lugar.direccion && (
                    <dd className="m-0 mt-1 text-muted">{event.lugar.direccion}</dd>
                  )}
                  {event.lugar.ciudad && (
                    <dd className="m-0 mt-1 text-muted">{event.lugar.ciudad}</dd>
                  )}
                  {mapUrl && (
                    <dd className="m-0 mt-2">
                      <a
                        className="font-bold text-brand-dark underline active:text-brand"
                        href={mapUrl}
                        rel="noreferrer"
                        target="_blank"
                      >
                        Ver ubicación
                      </a>
                    </dd>
                  )}
                </div>
              )}
              {typeof event.precioEntrada === "number" && (
                <div>
                  <dt className="font-bold text-muted">Entrada</dt>
                  <dd className="m-0 mt-1 text-ink">
                    {new Intl.NumberFormat("es-ES", {
                      style: "currency",
                      currency: "EUR",
                    }).format(event.precioEntrada)}
                  </dd>
                </div>
              )}
              {event.condicionesEntrada && (
                <div>
                  <dt className="font-bold text-muted">Condiciones</dt>
                  <dd className="m-0 mt-1 text-ink">{event.condicionesEntrada}</dd>
                </div>
              )}
            </dl>
            {ticketUrl && (
              <a
                className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-brand px-4 py-3 text-center text-sm font-bold text-white no-underline transition-colors hover:bg-brand-dark active:bg-brand-dark"
                href={ticketUrl}
                rel="noreferrer"
                target="_blank"
              >
                Consultar entradas
              </a>
            )}
            {event.urlPlaylistYoutube && getSafeExternalUrl(event.urlPlaylistYoutube) && (
              <a
                className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-md border border-line px-4 py-3 text-center text-sm font-bold text-ink no-underline transition-colors hover:border-brand hover:text-brand-dark active:bg-soft"
                href={getSafeExternalUrl(event.urlPlaylistYoutube)}
                rel="noreferrer"
                target="_blank"
              >
                Ver charlas
              </a>
            )}
          </aside>
        </div>
      </article>
    </main>
  );
}

export default EventDetailPage;
