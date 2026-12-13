import useEvents from "@/hooks/useEvents";
import EventList from "@/components/EventList";
import { Link } from "react-router-dom";

function getEventTime(event) {
  const timestamp = Date.parse(event.fecha || "");
  return Number.isNaN(timestamp) ? Number(event.anio) || 0 : timestamp;
}

function EventsPage() {
  // La página toma los eventos y su estado de carga/error del contexto compartido.
  const { events, loading, error, updateEvent, deleteEvent } = useEvents();
  const highlightedEvent = events.reduce(
    (latestEvent, event) =>
      getEventTime(event) > getEventTime(latestEvent) ? event : latestEvent,
    events[0],
  );

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      <section
        aria-labelledby="events-title"
        className="grid gap-7 rounded-2xl bg-soft p-6 sm:p-9 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:p-16"
      >
        <div>
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.12em] text-brand-dark">
            TEDxGranada · Ideas que merece la pena difundir
          </p>
          <h1
            className="m-0 text-[2.6rem] font-extrabold leading-[0.99] tracking-[-0.065em] text-ink sm:text-5xl lg:text-7xl"
            id="events-title"
          >
            Ideas que se sienten,
            <br />
            conversaciones que transforman.
          </h1>
          <p className="mt-5 max-w-xl text-base text-muted sm:text-lg">
            Desde Granada compartimos ideas que inspiran, conectan y abren nuevas
            conversaciones.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-brand px-4 py-2.5 text-sm font-bold text-white no-underline shadow-[2px_2px_0_#24201f] transition-colors hover:bg-brand-dark"
              href="#eventos"
            >
              Explorar eventos
            </a>
            <Link
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-line bg-white px-4 py-2.5 text-sm font-bold text-ink no-underline transition-colors hover:border-brand hover:text-brand-dark"
              to="/posts"
            >
              Leer el blog
            </Link>
          </div>
        </div>

        {highlightedEvent && (
          <article className="relative isolate flex min-h-72 items-end overflow-hidden rounded-xl bg-ink shadow-card sm:min-h-96">
            {highlightedEvent.imagenPortada ? (
              <img
                className="absolute inset-0 z-0 h-full w-full object-cover"
                src={highlightedEvent.imagenPortada}
                alt={`Imagen de ${highlightedEvent.nombre}`}
              />
            ) : (
              <div
                aria-hidden="true"
                className="absolute inset-0 z-0 grid place-items-center bg-gradient-to-br from-ink to-brand font-extrabold text-white"
              >
                TEDxGranada
              </div>
            )}
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <div className="relative z-20 w-full p-5 text-white sm:p-7">
              <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.1em] text-rose-200">
                {highlightedEvent.tipo || "Una edición TEDxGranada"}
                {highlightedEvent.anio ? ` · ${highlightedEvent.anio}` : ""}
              </p>
              <h2 className="m-0 text-2xl font-extrabold leading-tight tracking-[-0.04em] sm:text-3xl">
                {highlightedEvent.nombre}
              </h2>
              {highlightedEvent.lugar?.nombre && (
                <span className="mt-2 block text-sm text-white/85">
                  {highlightedEvent.lugar.nombre}
                </span>
              )}
            </div>
          </article>
        )}
      </section>

      <section
        className="mt-14 scroll-mt-28 sm:mt-20"
        id="eventos"
        aria-labelledby="archive-title"
      >
        <div className="mb-6 flex items-end justify-between gap-5">
          <div>
            <p className="mb-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-brand-dark">
              Archivo de eventos
            </p>
            <h2
              className="m-0 text-3xl font-extrabold leading-tight tracking-[-0.055em] text-ink sm:text-4xl"
              id="archive-title"
            >
              Ediciones TEDxGranada
            </h2>
          </div>
          <Link
            className="text-sm font-bold text-brand-dark no-underline hover:underline"
            to="/events/new"
          >
            Añadir evento <span aria-hidden="true">↗</span>
          </Link>
        </div>

        {loading && (
          <p
            className="rounded-lg border border-dashed border-line bg-white/70 p-6 text-center text-muted"
            role="status"
          >
            Cargando eventos...
          </p>
        )}

        {error && (
          <p
            className="rounded-lg border border-red-200 bg-white p-6 text-center text-red-800"
            role="alert"
          >
            Error: {error}
          </p>
        )}

        {!loading && !error && (
          <EventList events={events} onUpdate={updateEvent} onDelete={deleteEvent} />
        )}
      </section>
    </main>
  );
}

export default EventsPage;
