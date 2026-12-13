import { useNavigate } from "react-router-dom";
import EventForm from "@/components/EventForm";
import useEvents from "@/hooks/useEvents";

function CreateEventPage() {
  const { addEvent, loading } = useEvents();
  const navigate = useNavigate();

  // Cuando el evento queda guardado, volvemos a la página del listado.
  async function handleCreate(eventData) {
    await addEvent(eventData);
    navigate("/", { replace: true });
  }

  return (
    <main className="events-page">
      <section className="events-intro" aria-labelledby="create-event-title">
        <p className="eyebrow">TEDxGranada</p>
        <h2 id="create-event-title">Crear un evento</h2>
        <p>Completa los datos para añadir un evento a la lista.</p>
      </section>
      <EventForm onCreate={handleCreate} disabled={loading} />
    </main>
  );
}

export default CreateEventPage;
