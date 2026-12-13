import EventCard from "@/components/EventCard";

// Recibe los eventos de la página y crea una tarjeta para cada uno.
function EventList({ events, onUpdate, onDelete }) {
  if (events.length === 0) {
    return <p className="events-message">Todavía no hay eventos publicados.</p>;
  }

  return (
    <ul className="events-list">
      {events.map(({ _id, ...event }) => (
        <EventCard
          key={_id}
          eventId={_id}
          {...event}
          onUpdate={(updatedEvent) => onUpdate(_id, updatedEvent)}
          onDelete={() => onDelete(_id)}
        />
      ))}
    </ul>
  );
}

export default EventList;
