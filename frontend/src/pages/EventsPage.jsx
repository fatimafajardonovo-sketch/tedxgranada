import { useEffect, useState } from "react";
import { createEvent, getEvents } from "@/services/api";
import EventForm from "@/components/EventForm";
import EventList from "@/components/EventList";

function EventsPage() {
  const [events, setEvents] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // GET: carga los eventos al montar y cancela la petición al desmontar.
  useEffect(() => {
    const controller = new AbortController();

    getEvents({ signal: controller.signal })
      .then((data) => setEvents(data))
      .catch((err) => {
        // Una petición cancelada no es un error que debamos mostrar al usuario.
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      })
      .finally(() => {
        // No actualiza el estado si el componente ya se ha desmontado.
        if (!controller.signal.aborted) {
          setCargando(false);
        }
      });

    return () => controller.abort();
  }, []);

  // POST: crea el evento y lo añade al principio de la lista.
  async function handleCreate(newEvent) {
    const createdEvent = await createEvent(newEvent);
    setEvents((currentEvents) => [createdEvent, ...currentEvents]);
    setError(null);
  }

  return (
    <main className="events-page">
      <section className="events-intro" aria-labelledby="events-title">
        <p className="eyebrow">TEDxGranada</p>
        <h2 id="events-title">Nuestros eventos</h2>
        <p>Descubre las ediciones y encuentros TEDxGranada.</p>
      </section>

      <EventForm onCreate={handleCreate} disabled={cargando} />

      {cargando && (
        <p className="events-message" role="status">
          Cargando eventos...
        </p>
      )}

      {error && (
        <p className="events-message events-error" role="alert">
          Error: {error}
        </p>
      )}

      {!cargando && !error && <EventList events={events} />}
    </main>
  );
}

export default EventsPage;
