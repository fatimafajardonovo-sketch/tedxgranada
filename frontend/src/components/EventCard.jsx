import { useState } from "react";
import EventForm from "@/components/EventForm";

function formatDate(date) {
  if (!date) {
    return null;
  }

  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) {
    return null;
  }

  return new Intl.DateTimeFormat("es-ES", { dateStyle: "long" }).format(
    parsedDate,
  );
}

function EventCard({ eventId, onUpdate, onDelete, ...eventFields }) {
  const event = { _id: eventId, ...eventFields };
  const {
    nombre,
    tematica,
    fecha,
    horaInicio,
    lugar,
    imagenPortada,
    tipo,
    anio,
    descripcion,
  } = event;
  const [state, setState] = useState({
    editing: false,
    deleting: false,
    error: null,
  });
  const eventDate = formatDate(fecha);

  async function handleUpdate(updatedEvent) {
    await onUpdate(updatedEvent);
    setState((currentState) => ({
      ...currentState,
      editing: false,
      error: null,
    }));
  }

  function handleCancelEdit() {
    setState((currentState) => ({ ...currentState, editing: false }));
  }

  async function handleDelete() {
    if (!window.confirm(`¿Seguro que quieres eliminar "${nombre}"?`)) {
      return;
    }

    setState((currentState) => ({
      ...currentState,
      deleting: true,
      error: null,
    }));

    try {
      await onDelete();
    } catch (requestError) {
      setState((currentState) => ({
        ...currentState,
        error: requestError.message,
      }));
    } finally {
      setState((currentState) => ({ ...currentState, deleting: false }));
    }
  }

  if (state.editing) {
    return (
      <li className="event-card event-card-editing">
        <EventForm
          eventToEdit={event}
          onUpdate={handleUpdate}
          onCancel={handleCancelEdit}
        />
      </li>
    );
  }

  return (
    <li className="event-card">
      {imagenPortada && (
        <img
          className="event-image"
          src={imagenPortada}
          alt={`Imagen de ${nombre}`}
          loading="lazy"
        />
      )}
      <div className="event-heading">
        <p>{tipo || "Evento TEDx"}</p>
        {anio && <p>{anio}</p>}
      </div>
      <h3>{nombre || "Evento sin nombre"}</h3>
      {tematica && <p className="event-theme">{tematica}</p>}
      {descripcion && <p>{descripcion}</p>}
      <div className="event-details">
        {eventDate && <span>{eventDate}</span>}
        {horaInicio && <span>{horaInicio}</span>}
        {lugar?.nombre && <span>{lugar.nombre}</span>}
        {lugar?.ciudad && <span>{lugar.ciudad}</span>}
      </div>
      {state.error && (
        <p className="events-message events-error" role="alert">
          No se pudo eliminar el evento: {state.error}
        </p>
      )}
      <div className="event-actions">
        <button
          type="button"
          onClick={() =>
            setState((currentState) => ({
              ...currentState,
              editing: true,
              error: null,
            }))
          }
        >
          Editar
        </button>
        <button
          type="button"
          className="event-delete-button"
          disabled={state.deleting}
          onClick={handleDelete}
        >
          {state.deleting ? "Eliminando..." : "Eliminar"}
        </button>
      </div>
    </li>
  );
}

export default EventCard;
