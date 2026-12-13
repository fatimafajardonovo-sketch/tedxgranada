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
function EventList({ events }) {
  if (events.length === 0) {
    return <p className="events-message">Todavía no hay eventos publicados.</p>;
  }

  return (
    <ul className="events-list">
      {events.map((event) => {
        const eventDate = formatDate(event.fecha);

        return (
          <li className="event-card" key={event._id}>
            <div className="event-heading">
              <p>{event.tipo || "Evento TEDx"}</p>
              {event.anio && <p>{event.anio}</p>}
            </div>
            <h3>{event.nombre || "Evento sin nombre"}</h3>
            {event.tematica && <p className="event-theme">{event.tematica}</p>}
            {event.descripcion && <p>{event.descripcion}</p>}
            <div className="event-details">
              {eventDate && <span>{eventDate}</span>}
              {event.horaInicio && <span>{event.horaInicio}</span>}
              {event.lugar?.nombre && <span>{event.lugar.nombre}</span>}
              {event.lugar?.ciudad && <span>{event.lugar.ciudad}</span>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default EventList;
