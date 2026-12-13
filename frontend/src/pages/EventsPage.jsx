import useEvents from "@/hooks/useEvents";
import usePageMetadata from "@/hooks/usePageMetadata";
import EventList from "@/components/EventList";
import { Link } from "react-router-dom";

function EventsPage() {
  const { events, loading, error, updateEvent, deleteEvent } = useEvents();
  usePageMetadata(
    "Ediciones TEDxGranada",
    "Explora los eventos, las ideas y las temáticas de cada edición TEDxGranada.",
  );

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      <section
        aria-labelledby="events-title"
        className="rounded-2xl bg-soft p-6 sm:p-9 lg:p-14"
      >
        <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.12em] text-brand-dark">
          Archivo de eventos
        </p>
        <h1
          className="m-0 text-[2.6rem] font-extrabold leading-[0.99] tracking-[-0.065em] text-ink sm:text-5xl lg:text-6xl"
          id="events-title"
        >
          Ediciones TEDxGranada
        </h1>
        <p className="mb-0 mt-5 max-w-2xl text-base text-muted sm:text-lg">
          Descubre las ideas, temáticas y encuentros de cada edición celebrada
          en Granada y su entorno.
        </p>
      </section>

      <section
        className="mt-10 scroll-mt-28 sm:mt-14"
        aria-labelledby="archive-title"
      >
        <div className="mb-6 flex items-end justify-between gap-5">
          <div>
            <h2
              className="m-0 text-2xl font-extrabold leading-tight tracking-[-0.055em] text-ink sm:text-3xl"
              id="archive-title"
            >
              Todas las ediciones
            </h2>
          </div>
          <Link
            className="text-sm font-bold text-brand-dark no-underline hover:underline active:text-brand"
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
