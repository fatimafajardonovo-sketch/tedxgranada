// Este componente recibe los posts de PostsPage y se encarga de enseñarlos.
function PostList({ posts }) {
  // Si el servidor no ha devuelto ningún post, mostramos un mensaje en vez de tarjetas vacías.
  if (posts.length === 0) {
    return (
      <p className="events-message">Todavía no hay publicaciones.</p>
    );
  }

  return (
    <ul className="posts-list">
      {/* Recorremos los posts y hacemos una tarjeta para cada uno.
          El _id identifica cada post y ayuda a React a reconocerlo. */}
      {posts.map((post) => (
        <li key={post._id} className="post-card">
          <div className="post-meta">
            {/* Indicamos de qué tipo es y si está publicado o sigue como borrador. */}
            <span>{post.categoria}</span>
            <span>{post.publicado ? "Publicado" : "Borrador"}</span>
          </div>
          <h3>{post.titulo}</h3>
          {/* Preferimos el texto corto; si no existe, enseñamos el contenido del post. */}
          <p>{post.extracto || post.contenido}</p>
          {/* Mostramos la fecha con el formato habitual en español. */}
          <time dateTime={post.fechaPublicacion}>
            {new Date(post.fechaPublicacion).toLocaleDateString("es-ES")}
          </time>
        </li>
      ))}
    </ul>
  );
}

export default PostList;
