import { useEffect, useState } from "react";
import {
  createEvent,
  deleteEvent as deleteEventRequest,
  getEvents,
  updateEvent as updateEventRequest,
} from "@/services/api";
import { EventsContext } from "@/context/EventsContext";

function EventsProvider({ children }) {
  // El contexto comparte la lista y los estados de carga y error con las páginas.
  const [state, setState] = useState({
    events: [],
    loading: true,
    error: null,
  });

  // pide los eventos a través del servicio de API
  useEffect(() => {
    const controller = new AbortController();

    // Al entrar en la aplicación, pedimos a la API los eventos existentes.
    getEvents({ signal: controller.signal })
      .then((events) => {
        setState((currentState) => ({ ...currentState, events }));
      })
      .catch((requestError) => {
        if (requestError.name !== "AbortError") {
          setState((currentState) => ({
            ...currentState,
            error: requestError.message,
          }));
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setState((currentState) => ({ ...currentState, loading: false }));
        }
      });

    // Si la aplicación se cierra durante la petición, la cancelamos.
    return () => controller.abort();
  }, []);

  // Guarda el evento en la API y añade a la lista la respuesta del servidor.
  async function addEvent(newEvent) {
    const createdEvent = await createEvent(newEvent);
    setState((currentState) => ({
      ...currentState,
      events: [createdEvent, ...currentState.events],
      error: null,
    }));
    return createdEvent;
  }

  // Guarda los cambios y sustituye en la lista la versión anterior del evento.
  async function updateEvent(eventId, updatedEvent) {
    const savedEvent = await updateEventRequest(eventId, updatedEvent);
    setState((currentState) => ({
      ...currentState,
      events: currentState.events.map((event) =>
        event._id === eventId ? savedEvent : event,
      ),
    }));
    return savedEvent;
  }

  // Elimina el evento del servidor y, si todo va bien, también de la lista.
  async function deleteEvent(eventId) {
    await deleteEventRequest(eventId);
    setState((currentState) => ({
      ...currentState,
      events: currentState.events.filter((event) => event._id !== eventId),
    }));
  }

  return (
    <EventsContext.Provider
      value={{ ...state, addEvent, updateEvent, deleteEvent }}
    >
      {children}
    </EventsContext.Provider>
  );
}

export default EventsProvider;
