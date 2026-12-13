import { EVENT_TYPES } from "@/constants";
import useForm from "@/hooks/useForm";

// Valores vacíos para crear un evento nuevo.
const initialForm = {
  nombre: "",
  slug: "",
  tipo: EVENT_TYPES[0],
  anio: "",
  tematica: "",
  descripcion: "",
  lugarNombre: "",
};

// Cuando editamos, rellenamos el formulario con los datos del evento elegido.
function getFormValues(event) {
  if (!event) {
    return initialForm;
  }

  return {
    nombre: event.nombre ?? "",
    slug: event.slug ?? "",
    tipo: event.tipo ?? EVENT_TYPES[0],
    anio: event.anio ?? "",
    tematica: event.tematica ?? "",
    descripcion: event.descripcion ?? "",
    lugarNombre: event.lugar?.nombre ?? "",
  };
}

function EventForm({
  onCreate,
  onUpdate,
  eventToEdit = null,
  onCancel,
  disabled = false,
}) {
  const isEditing = Boolean(eventToEdit);
  const {
    values: form,
    submitting,
    error,
    handleChange,
    handleSubmit,
  } = useForm(getFormValues(eventToEdit));

  async function saveEvent(formValues) {
    // El año se escribe como texto, pero lo enviamos como número.
    // El nombre del recinto se guarda dentro del objeto lugar.
    const eventData = {
      nombre: formValues.nombre.trim(),
      slug: formValues.slug.trim(),
      tipo: formValues.tipo,
      anio: Number(formValues.anio),
      tematica: formValues.tematica.trim(),
      descripcion: formValues.descripcion.trim(),
      lugar: {
        // Al editar, mantenemos los datos del lugar que este formulario no muestra.
        ...(eventToEdit?.lugar || {}),
        nombre: formValues.lugarNombre.trim(),
      },
    };

    if (isEditing) {
      await onUpdate(eventData);
      onCancel();
      return;
    }

    await onCreate(eventData);
  }

  return (
    <form
      className="event-form"
      onSubmit={(event) => handleSubmit(event, saveEvent)}
    >
      <h2>{isEditing ? "Editar evento" : "Crear un evento"}</h2>
      <fieldset disabled={disabled || submitting}>
        <div className="event-form-grid">
          <label>
            Nombre
            <input
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Slug
            <input
              name="slug"
              value={form.slug}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Tipo
            <select
              name="tipo"
              value={form.tipo}
              onChange={handleChange}
              required
            >
              {EVENT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>

          <label>
            Año
            <input
              name="anio"
              type="number"
              min="1900"
              step="1"
              value={form.anio}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Temática
            <input
              name="tematica"
              value={form.tematica}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Lugar
            <input
              name="lugarNombre"
              value={form.lugarNombre}
              onChange={handleChange}
              required
            />
          </label>
        </div>

        <label>
          Descripción
          <textarea
            name="descripcion"
            rows="4"
            value={form.descripcion}
            onChange={handleChange}
            required
          />
        </label>

        <button
          className="event-form-submit"
          type="submit"
          disabled={disabled || submitting}
        >
          {submitting
            ? isEditing
              ? "Guardando..."
              : "Creando..."
            : isEditing
              ? "Guardar cambios"
              : "Crear evento"}
        </button>

        {isEditing && (
          <button
            className="event-form-cancel"
            type="button"
            onClick={onCancel}
          >
            Cancelar
          </button>
        )}
      </fieldset>

      {error && (
        <p className="event-form-error" role="alert">
          No se pudo {isEditing ? "actualizar" : "crear"} el evento: {error}
        </p>
      )}
    </form>
  );
}

export default EventForm;
