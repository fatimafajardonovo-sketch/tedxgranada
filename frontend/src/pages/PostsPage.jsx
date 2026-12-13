import { useEffect, useState } from "react";
import { createPost, getPosts } from "@/services/api";
import PostList from "@/components/PostList";
import PostForm from "@/components/PostForm";

function PostsPage() {
  // Aquí guardamos lo que necesita esta página:
  // los posts que llegaron, si todavía estamos esperando y si hubo algún error.
  const [state, setState] = useState({
    posts: [],
    cargando: true,
    error: null,
  });
  const { posts, cargando, error } = state;

  // Al abrir esta página, pedimos los posts reales al servidor.
  // El [] indica que esta carga se hace una vez, al entrar en la página.
  useEffect(() => {
    const controller = new AbortController();

    getPosts({ signal: controller.signal })
      .then((data) => {
        // Si todo va bien, guardamos los posts recibidos para que React los muestre.
        setState((currentState) => ({ ...currentState, posts: data }));
      })
      .catch((requestError) => {
        // Si algo falla, guardamos el mensaje para poder enseñárselo a la persona usuaria.
        // Si salimos de la página y cancelamos la petición, no mostramos un error.
        if (requestError.name !== "AbortError") {
          setState((currentState) => ({
            ...currentState,
            error: requestError.message,
          }));
        }
      })
      .finally(() => {
        // Tanto si funciona como si falla, dejamos de mostrar "cargando".
        // Si la petición se canceló al salir, ya no hace falta actualizar la página.
        if (!controller.signal.aborted) {
          setState((currentState) => ({ ...currentState, cargando: false }));
        }
      });

    // Si nos vamos de esta página antes de recibir respuesta, cancelamos la petición.
    return () => controller.abort();
  }, []);

  // Esta función se la pasamos al formulario.
  // Primero guarda el post en el servidor y, cuando vuelve creado, lo añade a la lista.
  async function handleCreate(newPost) {
    const createdPost = await createPost(newPost);
    setState((currentState) => ({
      ...currentState,
      // Conservamos los posts que ya teníamos y ponemos el nuevo al principio.
      posts: [createdPost, ...currentState.posts],
    }));
  }

  return (
    <main className="posts-page">
      {/* Título y breve presentación de esta sección. */}
      <section className="posts-intro" aria-labelledby="posts-title">
        <p className="eyebrow">TEDxGranada</p>
        <h2 id="posts-title">Noticias y publicaciones</h2>
        <p>Artículos y novedades de TEDxGranada.</p>
      </section>

      {/* El formulario avisa a esta página cuando se quiere crear un post.
          Lo bloqueamos mientras esperamos a que cargue la lista. */}
      <PostForm onCreate={handleCreate} disabled={cargando} />

      {/* Mientras llegan los datos, contamos lo que está pasando. */}
      {cargando && (
        <p className="events-message" role="status">
          Cargando publicaciones...
        </p>
      )}

      {error && (
        <p className="events-message events-error" role="alert">
          Error: {error}
        </p>
      )}

      {/* Solo mostramos la lista cuando terminó la carga y no hubo error. */}
      {!cargando && !error && <PostList posts={posts} />}
    </main>
  );
}

export default PostsPage;
