import EventCard from "@/components/EventCard";

// Recibe los eventos de la página y crea una tarjeta para cada uno.
function EventList({ events, onUpdate, onDelete }) {
  if (events.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-line bg-white/70 p-6 text-center text-muted">
        Todavía no hay eventos publicados.
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
