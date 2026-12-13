import { useNavigate } from "react-router-dom";
import EventForm from "@/components/EventForm";
import useEvents from "@/hooks/useEvents";
import usePageMetadata from "@/hooks/usePageMetadata";

function CreateEventPage() {
  const { addEvent, loading } = useEvents();
  const navigate = useNavigate();
  usePageMetadata(
    "Crear un evento",
    "Añade una edición a la lista de eventos de TEDxGranada.",
  );

  // Cuando el evento queda guardado, volvemos al archivo de ediciones.
  async function handleCreate(eventData) {
    await addEvent(eventData);
    navigate("/events", { replace: true });
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      <section
        aria-labelledby="create-event-title"
        className="rounded-xl bg-soft p-6 sm:p-9"
      >
        <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.12em] text-brand-dark">
          TEDxGranada
        </p>
        <h1
          className="m-0 text-4xl font-extrabold tracking-[-0.055em] text-ink sm:text-5xl"
          id="create-event-title"
        >
          Crear un evento
        </h1>
        <p className="mb-0 mt-3 text-muted">
          Completa los datos para añadir un evento a la lista.
        </p>
      </section>
      <EventForm onCreate={handleCreate} disabled={loading} />
    </main>
  );
}

export default CreateEventPage;
