import { API_URL } from "@/constants";

// Comparte la construcción de peticiones y el tratamiento de respuestas entre los métodos CRUD.
async function request(path, { method = "GET", body, signal } = {}) {
  const response = await fetch(`${API_URL.replace(/\/+$/, "")}${path}`, {
    method,
    // Las peticiones con body envían JSON; los GET y DELETE no necesitan estas cabeceras.
    headers: body === undefined ? {} : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal,
  });
  let data;

  try {
    data = await response.json();
  } catch {
    // No ocultamos una respuesta inválida, aunque el servidor no haya enviado JSON.
    if (response.ok) {
      throw new Error("La API devolvió una respuesta JSON no válida.");
    }

    throw new Error(`Error HTTP ${response.status}: respuesta no válida.`);
  }

  if (!response.ok) {
    throw new Error(data?.mensaje || data?.error || `Error HTTP ${response.status}.`);
  }

  return data;
}

// Estas funciones usan rutas relativas porque API_URL ya incluye el prefijo /api.
// GET /api/events: obtiene la lista de eventos.
export function getEvents({ signal } = {}) {
  return request("/events", { signal });
}

// POST /api/events: crea un evento con los datos 
export function createEvent(event) {
  return request("/events", { 
    method: "POST", 
    body: event });
}

// PUT /api/events/:id: actualiza un evento existente.
export function updateEvent(id, event) {
  return request(`/events/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: event,
  });
}

// DELETE /api/events/:id: elimina un evento existente.
export function deleteEvent(id) {
  return request(`/events/${encodeURIComponent(id)}`, { method: "DELETE" });
}

// Pide al servidor la lista de posts. También puede cancelar el pedido si salimos de la página.
export function getPosts({ signal } = {}) {
  return request("/posts", { signal });
}

// Envía al servidor los datos del formulario y devuelve el post que se acaba de crear.
export function createPost(post) {
  return request("/posts", { 
    method: "POST", 
    body: post });
}
