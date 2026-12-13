import { useState } from "react";
import {
  formControlClass,
  formLabelClass,
  formSubmitButtonClass,
} from "@/components/formStyles";

// Así empiezan los campos cuando abrimos el formulario y así se limpian después de crear un post.
// Escribimos las etiquetas en una caja de texto y luego las separamos por comas.
const initialForm = {
  titulo: "",
  slug: "",
  contenido: "",
  extracto: "",
  categoria: "anuncio",
  etiquetas: "",
  fechaPublicacion: "",
  publicado: true,
  autor: "",
};

// Son las categorías que podemos elegir; tienen que coincidir con las aceptadas por el servidor.
const categories = [
  "anuncio",
  "entrevista",
  "consejos",
  "recomendaciones",
  "divulgacion",
  "ponentes",
  "resumen",
  "patrocinadores",
];

function PostForm({ onCreate, disabled = false }) {
  // Guardamos en un solo sitio lo que se escribe, si estamos guardando y si aparece un error.
  const [state, setState] = useState({
    values: initialForm,
    submitting: false,
    error: null,
  });
  const { values, submitting, error } = state;

  // Cada vez que escribimos o cambiamos una opción, actualizamos ese campo.
  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setState((currentState) => ({
      ...currentState,
      values: {
        ...currentState.values,
        // La casilla de "Publicado" se lee de forma distinta al resto de campos.
        [name]: type === "checkbox" ? checked : value,
      },
      // Si estamos corrigiendo el formulario, quitamos el error anterior.
      error: null,
    }));
  }

  async function handleSubmit(event) {
    // Evitamos que el navegador recargue la página al pulsar el botón.
    event.preventDefault();
    // Avisamos en pantalla que estamos guardando y quitamos un posible error anterior.
    setState((currentState) => ({
      ...currentState,
      submitting: true,
      error: null,
    }));

    try {
      // Preparamos lo escrito para enviarlo:
      // la fecha con el formato que espera el servidor, las etiquetas como lista
      // y el ID del autor sin espacios sobrantes.
      const newPost = {
        ...values,
        fechaPublicacion: new Date(values.fechaPublicacion).toISOString(),
        etiquetas: values.etiquetas
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
        autor: values.autor.trim(),
      };

      // Pedimos a PostsPage que lo guarde. Esa página se comunica con la API.
      await onCreate(newPost);
      // Si se guardó bien, dejamos el formulario vacío para poder usarlo otra vez.
      setState({ values: initialForm, submitting: false, error: null });
    } catch (requestError) {
      // Si no se pudo guardar, dejamos los datos escritos y mostramos qué falló.
      setState((currentState) => ({
        ...currentState,
        error: requestError.message,
      }));
    } finally {
      // Pase lo que pase, dejamos de indicar que estamos guardando.
      setState((currentState) => ({ ...currentState, submitting: false }));
    }
  }

  return (
    <form
      className="my-5 grid w-full gap-5 rounded-xl border border-line bg-white p-5 text-ink shadow-card sm:p-8"
      onSubmit={handleSubmit}
    >
      <h2 className="m-0 text-2xl font-extrabold tracking-[-0.04em] text-ink">
        Crear una publicación
      </h2>
      {/* Desactivamos los campos mientras carga la página o se está guardando el post. */}
      <fieldset
        className="grid gap-4 disabled:cursor-wait"
        disabled={disabled || submitting}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Datos principales: título, dirección corta, categoría y fecha de publicación. */}
          <label className={formLabelClass}>
            Título
            <input
              className={formControlClass}
              name="titulo"
              value={values.titulo}
              onChange={handleChange}
              required
            />
          </label>

          <label className={formLabelClass}>
            Slug
            <input
              className={formControlClass}
              name="slug"
              value={values.slug}
              onChange={handleChange}
              required
            />
          </label>

          <label className={formLabelClass}>
            Categoría
            <select
              className={formControlClass}
              name="categoria"
              value={values.categoria}
              onChange={handleChange}
              required
            >
              {/* Creamos una opción del desplegable por cada categoría permitida. */}
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>

          <label className={formLabelClass}>
            Fecha de publicación
            <input
              className={formControlClass}
              type="date"
              name="fechaPublicacion"
              value={values.fechaPublicacion}
              onChange={handleChange}
              required
            />
          </label>

          <label className={formLabelClass}>
            ID MongoDB del autor
            {/* Aquí indicamos quién firma el post usando el ID de su usuario. */}
            <input
              className={formControlClass}
              name="autor"
              value={values.autor}
              onChange={handleChange}
              pattern="[a-fA-F0-9]{24}"
              title="Introduce un ID de MongoDB de 24 caracteres hexadecimales."
              required
            />
          </label>

          <label className={formLabelClass}>
            Etiquetas (separadas por comas)
            <input
              className={formControlClass}
              name="etiquetas"
              value={values.etiquetas}
              onChange={handleChange}
            />
          </label>
        </div>

        <label className={formLabelClass}>
          Extracto
          <textarea
            className={`${formControlClass} min-h-20 resize-y`}
            name="extracto"
            value={values.extracto}
            onChange={handleChange}
            rows="2"
          />
        </label>

        <label className={formLabelClass}>
          Contenido
          <textarea
            className={`${formControlClass} min-h-36 resize-y`}
            name="contenido"
            value={values.contenido}
            onChange={handleChange}
            rows="6"
            required
          />
        </label>

        <label className="flex items-center gap-2 text-sm font-bold text-ink">
          <input
            className="h-4 w-4 accent-brand"
            type="checkbox"
            name="publicado"
            checked={values.publicado}
            onChange={handleChange}
          />
          {/* Si se desmarca, se crea como borrador en vez de publicarse inmediatamente. */}
          Publicar inmediatamente
        </label>

        <button className={formSubmitButtonClass} type="submit">
          {submitting ? "Guardando..." : "Crear publicación"}
        </button>
      </fieldset>

      {/* Si ocurre un error al guardar, lo explicamos debajo del formulario. */}
      {error && (
        <p
          className="m-0 rounded-md bg-red-50 p-3 text-sm text-red-800"
          role="alert"
        >
          No se pudo crear la publicación: {error}
        </p>
      )}
    </form>
  );
}

export default PostForm;
