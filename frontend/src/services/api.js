import { API_URL } from "@/constants";

// Centraliza las peticiones HTTP y el manejo de respuestas de la API.
async function request(path, { method = "GET", body, signal } = {}) {
  const response = await fetch(`${API_URL.replace(/\/+$/, "")}${path}`, {
    method,
    headers: body === undefined ? {} : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal,
  });
  let data;

  try {
    data = await response.json();
  } catch {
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

// GET /api/posts: obtiene la lista de publicaciones
export function getPosts({ signal } = {}) {
  return request("/posts", { signal });
}

// POST /api/posts: crea una publicación con los datos 
export function createPost(post) {
  return request("/posts", { 
    method: "POST", 
    body: post });
}
