import { EVENT_TYPES } from "@/constants";
import useForm from "@/hooks/useForm";
import {
  formControlClass,
  formLabelClass,
  formSubmitButtonClass,
} from "@/components/formStyles";

// Valores vacíos para crear un evento nuevo.
const INITIAL_FORM = {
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
    return INITIAL_FORM;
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
      className="my-5 grid w-full gap-5 rounded-xl border border-line bg-white p-5 shadow-card sm:p-8"
      onSubmit={(event) => handleSubmit(event, saveEvent)}
    >
      <h2 className="m-0 text-2xl font-extrabold tracking-[-0.04em] text-ink">
        {isEditing ? "Editar evento" : "Crear un evento"}
      </h2>
      <fieldset
        className="grid gap-4 disabled:cursor-wait"
        disabled={disabled || submitting}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className={formLabelClass}>
            Nombre
            <input
              className={formControlClass}
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              required
            />
          </label>

          <label className={formLabelClass}>
            Slug
            <input
              className={formControlClass}
              name="slug"
              value={form.slug}
              onChange={handleChange}
              required
            />
          </label>

          <label className={formLabelClass}>
            Tipo
            <select
              className={formControlClass}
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

          <label className={formLabelClass}>
            Año
            <input
              className={formControlClass}
              name="anio"
              type="number"
              min="1900"
              step="1"
              value={form.anio}
              onChange={handleChange}
              required
            />
          </label>

          <label className={formLabelClass}>
            Temática
            <input
              className={formControlClass}
              name="tematica"
              value={form.tematica}
              onChange={handleChange}
              required
            />
          </label>

          <label className={formLabelClass}>
            Lugar
            <input
              className={formControlClass}
              name="lugarNombre"
              value={form.lugarNombre}
              onChange={handleChange}
              required
            />
          </label>
        </div>

        <label className={formLabelClass}>
          Descripción
          <textarea
            className={`${formControlClass} min-h-28 resize-y`}
            name="descripcion"
            rows="4"
            value={form.descripcion}
            onChange={handleChange}
            required
          />
        </label>

        <button
          className={formSubmitButtonClass}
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
            className="min-h-10 justify-self-start rounded-md border border-line bg-white px-4 py-2 text-sm font-bold text-ink transition-colors hover:border-brand hover:text-brand-dark"
            type="button"
            onClick={onCancel}
          >
            Cancelar
          </button>
        )}
      </fieldset>

      {error && (
        <p className="m-0 rounded-md bg-red-50 p-3 text-sm text-red-800" role="alert">
          No se pudo {isEditing ? "actualizar" : "crear"} el evento: {error}
        </p>
      )}
    </form>
  );
}

export default EventForm;
