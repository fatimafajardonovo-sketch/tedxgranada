import { useEffect, useState } from "react";
import {
  createEvent,
  deleteEvent,
  getEvents,
  updateEvent,
} from "@/services/api";
import EventForm from "@/components/EventForm";
import EventList from "@/components/EventList";

function EventsPage() {
  // Agrupa la lista, los estados de carga/error y la selección de edición/eliminación.
  const [state, setState] = useState({
    events: [],
    cargando: true,
    error: null,
    editingEventId: null,
    deletingEventId: null,
    deleteError: null,
  });
  const {
    events,
    cargando,
    error,
    editingEventId,
    deletingEventId,
    deleteError,
  } = state;

  // GET inicial: al salir de la página se cancela la petición pendiente.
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

  // POST: espera la respuesta del backend y agrega el documento creado sin recargar.
  async function handleCreate(newEvent) {
    const createdEvent = await createEvent(newEvent);
    setState((currentState) => ({
      ...currentState,
      events: [createdEvent, ...currentState.events],
      error: null,
    }));
  }

  // PUT: reemplaza por ID el evento local con la versión devuelta por el backend.
  async function handleUpdate(eventId, updatedEvent) {
    const savedEvent = await updateEvent(eventId, updatedEvent);
    setState((currentState) => ({
      ...currentState,
      events: currentState.events.map((event) =>
        event._id === eventId ? savedEvent : event,
      ),
      error: null,
    }));
  }

  // Guarda el ID para que EventList abra la edición inline de esa tarjeta.
  function handleEdit(eventId) {
    setState((currentState) => ({
      ...currentState,
      editingEventId: eventId,
      deleteError: null,
    }));
  }

  // Cierra la edición sin enviar cambios.
  function handleCancelEdit() {
    setState((currentState) => ({
      ...currentState,
      editingEventId: null,
    }));
  }

  // DELETE: pide confirmación y elimina solo si el usuario la acepta.
  async function handleDelete(event) {
    if (!window.confirm(`¿Seguro que quieres eliminar "${event.nombre}"?`)) {
      return;
    }

    setState((currentState) => ({
      ...currentState,
      deletingEventId: event._id,
      deleteError: null,
    }));

    try {
      await deleteEvent(event._id);
      setState((currentState) => ({
        ...currentState,
        events: currentState.events.filter(
          (currentEvent) => currentEvent._id !== event._id,
        ),
        editingEventId:
          currentState.editingEventId === event._id
            ? null
            : currentState.editingEventId,
      }));
    } catch (requestError) {
      setState((currentState) => ({
        ...currentState,
        deleteError: requestError.message,
      }));
    } finally {
      setState((currentState) => ({
        ...currentState,
        deletingEventId: null,
      }));
    }
  }

  return (
    <main className="events-page">
      <section className="events-intro" aria-labelledby="events-title">
        <p className="eyebrow">TEDxGranada</p>
        <h2 id="events-title">Nuestros eventos</h2>
        <p>Descubre las ediciones y encuentros TEDxGranada.</p>
      </section>

      {/* Se desactiva durante el GET inicial para evitar una carrera entre carga y creación. */}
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

      {deleteError && (
        <p className="events-message events-error" role="alert">
          No se pudo eliminar el evento: {deleteError}
        </p>
      )}

      {!cargando && !error && (
        <EventList
          events={events}
          editingEventId={editingEventId}
          deletingEventId={deletingEventId}
          onEdit={handleEdit}
          onUpdate={handleUpdate}
          onCancelEdit={handleCancelEdit}
          onDelete={handleDelete}
        />
      )}
    </main>
  );
}

export default EventsPage;
