import EventForm from "@/components/EventForm";

// Convierte una fecha válida de la API al formato legible en español.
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

// Componente reutilizable: muestra los eventos recibidos mediante GET.
function EventList({
  events,
  editingEventId,
  deletingEventId,
  onEdit,
  onUpdate,
  onCancelEdit,
  onDelete,
}) {
  if (events.length === 0) {
    return <p className="events-message">Todavía no hay eventos publicados.</p>;
  }

  // Cada documento conserva su propia tarjeta usando el ID de MongoDB como key.
  return (
    <ul className="events-list">
      {events.map((event) => {
        const eventDate = formatDate(event.fecha);
        // Solo el evento seleccionado cambia su tarjeta por el formulario inline.
        const isEditing = editingEventId === event._id;

        return (
          <li
            className={isEditing ? "event-card event-card-editing" : "event-card"}
            key={event._id}
          >
            {isEditing ? (
              // El formulario aparece en el lugar de la tarjeta seleccionada.
              <EventForm
                eventToEdit={event}
                onUpdate={onUpdate}
                onCancel={onCancelEdit}
              />
            ) : (
              <>
                <div className="event-heading">
                  <p>{event.tipo || "Evento TEDx"}</p>
                  {event.anio && <p>{event.anio}</p>}
                </div>
                <h3>{event.nombre || "Evento sin nombre"}</h3>
                {event.tematica && (
                  <p className="event-theme">{event.tematica}</p>
                )}
                {event.descripcion && <p>{event.descripcion}</p>}
                <div className="event-details">
                  {eventDate && <span>{eventDate}</span>}
                  {event.horaInicio && <span>{event.horaInicio}</span>}
                  {event.lugar?.nombre && <span>{event.lugar.nombre}</span>}
                  {event.lugar?.ciudad && <span>{event.lugar.ciudad}</span>}
                </div>
                <div className="event-actions">
                  {/* Las acciones delegan la lógica al componente EventsPage. */}
                  <button type="button" onClick={() => onEdit(event._id)}>
                    Editar
                  </button>
                  <button
                    type="button"
                    className="event-delete-button"
                    disabled={deletingEventId === event._id}
                    onClick={() => onDelete(event)}
                  >
                    {deletingEventId === event._id
                      ? "Eliminando..."
                      : "Eliminar"}
                  </button>
                </div>
              </>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default EventList;
