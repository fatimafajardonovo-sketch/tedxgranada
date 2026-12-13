import { useState } from "react";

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
    <form className="event-form" onSubmit={handleSubmit}>
      <h2>Crear una publicación</h2>
      {/* Desactivamos los campos mientras carga la página o se está guardando el post. */}
      <fieldset disabled={disabled || submitting}>
        <div className="event-form-grid">
          {/* Datos principales: título, dirección corta, categoría y fecha de publicación. */}
          <label>
            Título
            <input
              name="titulo"
              value={values.titulo}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Slug
            <input
              name="slug"
              value={values.slug}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Categoría
            <select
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

          <label>
            Fecha de publicación
            <input
              type="date"
              name="fechaPublicacion"
              value={values.fechaPublicacion}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            ID MongoDB del autor
            {/* Aquí indicamos quién firma el post usando el ID de su usuario. */}
            <input
              name="autor"
              value={values.autor}
              onChange={handleChange}
              pattern="[a-fA-F0-9]{24}"
              title="Introduce un ID de MongoDB de 24 caracteres hexadecimales."
              required
            />
          </label>

          <label>
            Etiquetas (separadas por comas)
            <input
              name="etiquetas"
              value={values.etiquetas}
              onChange={handleChange}
            />
          </label>
        </div>

        <label>
          Extracto
          <textarea
            name="extracto"
            value={values.extracto}
            onChange={handleChange}
            rows="2"
          />
        </label>

        <label>
          Contenido
          <textarea
            name="contenido"
            value={values.contenido}
            onChange={handleChange}
            rows="6"
            required
          />
        </label>

        <label className="post-published-control">
          <input
            type="checkbox"
            name="publicado"
            checked={values.publicado}
            onChange={handleChange}
          />
          {/* Si se desmarca, se crea como borrador en vez de publicarse inmediatamente. */}
          Publicar inmediatamente
        </label>

        <button type="submit">
          {submitting ? "Guardando..." : "Crear publicación"}
        </button>
      </fieldset>

      {/* Si ocurre un error al guardar, lo explicamos debajo del formulario. */}
      {error && (
        <p className="event-form-error" role="alert">
          No se pudo crear la publicación: {error}
        </p>
      )}
    </form>
  );
}

export default PostForm;
