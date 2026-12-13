import useEvents from "@/hooks/useEvents";
import EventList from "@/components/EventList";

function EventsPage() {
  // La página toma los eventos y su estado de carga/error del contexto compartido.
  const { events, loading, error, updateEvent, deleteEvent } = useEvents();

  return (
    <main className="events-page">
      <section className="events-intro" aria-labelledby="events-title">
        <p className="eyebrow">TEDxGranada</p>
        <h2 id="events-title">Nuestros eventos</h2>
        <p>Descubre las ediciones y encuentros TEDxGranada.</p>
      </section>

      {loading && (
        <p className="events-message" role="status">
          Cargando eventos...
        </p>
      )}

      {error && (
        <p className="events-message events-error" role="alert">
          Error: {error}
        </p>
      )}

      {!loading && !error && (
        <EventList
          events={events}
          onUpdate={updateEvent}
          onDelete={deleteEvent}
        />
      )}
    </main>
  );
}

export default EventsPage;
