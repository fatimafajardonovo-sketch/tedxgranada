/* En EventsPage.jsx se gestionan los eventos y los estados de la pantalla:

events guarda la lista que devuelve el backend.
cargando indica si sigue pendiente la petición inicial.
error guarda el mensaje cuando una operación falla. */

import { useEffect, useState } from "react";
import { createEvent, getEvents } from "@/services/api";
import EventForm from "@/components/EventForm";
import EventList from "@/components/EventList";

function EventsPage() {
  const [state, setState] = useState({
    events: [],
    cargando: true,
    error: null,
  });
  const { events, cargando, error } = state;

  // GET: carga los eventos al montar y cancela la petición al desmontar
  /* useEffect llama a getEvents(). Si la respuesta llega correctamente, guarda los eventos; si falla, muestra el error. 
  El AbortController cancela la petición si la página se desmonta, para no intentar actualizar un componente que ya no está activo. */

  useEffect(() => {
    const controller = new AbortController();

    getEvents({ signal: controller.signal })
      .then((data) => {
        setState((currentState) => ({ ...currentState, events: data }));
      })
      .catch((err) => {
        // Una petición cancelada no es un error que debamos mostrar al usuario.
        if (err.name !== "AbortError") {
          setState((currentState) => ({ ...currentState, error: err.message }));
        }
      })
      .finally(() => {
        // No actualiza el estado si el componente ya se ha desmontado.
        if (!controller.signal.aborted) {
          setState((currentState) => ({ ...currentState, cargando: false }));
        }
      });

    return () => controller.abort();
  }, []);

// La función handleCreate recibe del formulario los datos nuevos, llama a createEvent() y, 
// cuando el backend devuelve el evento creado, lo añade al principio de la lista.
// Así aparece en pantalla sin volver a cargar la página.
  // POST: crea el evento y lo añade al principio de la lista.
  async function handleCreate(newEvent) {
    const createdEvent = await createEvent(newEvent);
    setState((currentState) => ({
      ...currentState,
      events: [createdEvent, ...currentState.events],
      error: null,
    }));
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
