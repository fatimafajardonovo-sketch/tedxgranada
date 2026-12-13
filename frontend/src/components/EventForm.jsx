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

function EventForm({ onCreate, disabled = false }) {
  const [state, setState] = useState({
    form: initialForm,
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
    setState((currentState) => ({
      ...currentState,
      submitting: true,
      error: "",
    }));

    try {
      // Adapta los valores del formulario al esquema que espera la API
      /*
      Los campos obligatorios se relacionan con el esquema del backend: nombre, slug, tipo, año, temática, descripción y 
      ombre del lugar. EVENT_TYPES proporciona las opciones válidas para el tipo. 
      El formulario se deshabilita mientras carga el listado y durante el envío.
      */
      await onCreate({
        nombre: form.nombre.trim(),
        slug: form.slug.trim(),
        tipo: form.tipo,
        anio: Number(form.anio),
        tematica: form.tematica.trim(),
        descripcion: form.descripcion.trim(),
        lugar: { nombre: form.lugarNombre.trim() },
      });
      setState((currentState) => ({ ...currentState, form: initialForm }));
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
      <h2>Crear un evento</h2>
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

        <button type="submit" disabled={disabled || submitting}>
          {submitting ? "Creando..." : "Crear evento"}
        </button>
      </fieldset>

      {error && (
        <p className="event-form-error" role="alert">
          No se pudo crear el evento: {error}
        </p>
      )}
    </form>
  );
}

export default EventForm;
