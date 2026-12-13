import { useState } from "react";
import EventForm from "@/components/EventForm";
import { Link } from "react-router-dom";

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
      <li className="min-w-0">
        <EventForm
          eventToEdit={event}
          onUpdate={handleUpdate}
          onCancel={handleCancelEdit}
        />
      </li>
    );
  }

  return (
    <li className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-line/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-card sm:p-6">
      {imagenPortada && (
        <img
          className="-mx-5 mb-5 h-52 w-[calc(100%+2.5rem)] bg-soft object-cover sm:-mx-6 sm:w-[calc(100%+3rem)]"
          src={imagenPortada}
          alt={`Imagen de ${nombre}`}
          loading="lazy"
        />
      )}
      <div className="flex justify-between gap-3 text-xs font-extrabold uppercase tracking-[0.08em] text-brand-dark">
        <p className="mb-2">{tipo || "Evento TEDx"}</p>
        {anio && <p className="mb-2">{anio}</p>}
      </div>
      <h3 className="mb-2 text-xl font-extrabold leading-tight tracking-[-0.035em] text-ink">
        {nombre || "Evento sin nombre"}
      </h3>
      {tematica && (
        <p className="mb-2 font-semibold text-ink">{tematica}</p>
      )}
      {descripcion && (
        <p className="line-clamp-4 text-sm text-muted">{descripcion}</p>
      )}
      <div className="mt-auto flex flex-wrap gap-x-4 gap-y-2 border-t border-line pt-4 text-sm text-muted">
        {eventDate && <span>{eventDate}</span>}
        {horaInicio && <span>{horaInicio}</span>}
        {lugar?.nombre && <span>{lugar.nombre}</span>}
        {lugar?.ciudad && <span>{lugar.ciudad}</span>}
      </div>
      {state.error && (
        <p
          className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-800"
          role="alert"
        >
          No se pudo eliminar el evento: {state.error}
        </p>
      )}
      <div className="mt-4 flex gap-2">
        <Link
          className="inline-flex min-h-10 items-center rounded-md bg-brand px-3 py-2 text-sm font-bold text-white no-underline transition-colors hover:bg-brand-dark active:bg-brand-dark"
          to={`/events/${event.slug || eventId}`}
        >
          Ver evento
        </Link>
        <button
          type="button"
          className="min-h-10 rounded-md border border-line px-3 py-2 text-sm font-bold text-ink transition-colors hover:border-brand hover:text-brand-dark active:bg-soft"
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
          className="min-h-10 rounded-md border border-red-200 px-3 py-2 text-sm font-bold text-red-800 transition-colors hover:border-red-500 hover:bg-red-50 active:bg-red-100"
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
