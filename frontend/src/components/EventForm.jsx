import { useState } from "react";
import { EVENT_TYPES } from "@/constants";

// Agrupa los campos controlados y sirve para limpiar el formulario al crearlo.
const initialForm = {
  nombre: "",
  slug: "",
  tipo: EVENT_TYPES[0],
  anio: "",
  tematica: "",
  descripcion: "",
  lugarNombre: "",
};

// Usa campos vacíos al crear y precarga los datos existentes al editar.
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
  // Un único estado agrupa valores, envío y error del formulario.
  const [state, setState] = useState({
    form: getFormValues(eventToEdit),
    submitting: false,
    error: "",
  });
  const { form, submitting, error } = state;

  // Actualiza el campo cuyo atributo name coincide con la propiedad del estado
  function handleChange(event) {
    const { name, value } = event.target;
    setState((currentState) => ({
      ...currentState,
      form: { ...currentState.form, [name]: value },
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    // Bloquea el formulario y borra el error anterior antes del envío.
    setState((currentState) => ({
      ...currentState,
      submitting: true,
      error: "",
    }));

    try {
      // Adapta los valores del formulario al esquema que espera la API
      const eventData = {
        nombre: form.nombre.trim(),
        slug: form.slug.trim(),
        tipo: form.tipo,
        anio: Number(form.anio),
        tematica: form.tematica.trim(),
        descripcion: form.descripcion.trim(),
        lugar: {
          // Conserva otros datos del lugar que el formulario no permite editar.
          ...(eventToEdit?.lugar || {}),
          nombre: form.lugarNombre.trim(),
        },
      };

      if (isEditing) {
        // En edición se envía el ID y se cierra el formulario solo si el PUT funciona.
        await onUpdate(eventToEdit._id, eventData);
        onCancel();
      } else {
        await onCreate(eventData);
        // Al crear, deja los campos listos para añadir otro evento.
        setState((currentState) => ({ ...currentState, form: initialForm }));
      }
    } catch (requestError) {
      setState((currentState) => ({
        ...currentState,
        error: requestError.message,
      }));
    } finally {
      setState((currentState) => ({ ...currentState, submitting: false }));
    }
  }

  return (
    <form className="event-form" onSubmit={handleSubmit}>
      <h2>{isEditing ? "Editar evento" : "Crear un evento"}</h2>
      {/* El padre puede desactivarlo mientras carga el GET; submitting lo bloquea durante POST/PUT. */}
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
