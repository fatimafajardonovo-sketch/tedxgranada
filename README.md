# TEDxGranada · Base de datos, API REST y frontend (PEC 2–4)

Proyecto de base de datos MongoDB Atlas, API REST y frontend React para TEDxGranada.
Asignatura: Desarrollo Web Fullstack (CEI).

## Descripción

El repositorio contiene el modelo de datos y los documentos de ejemplo de la PEC 2, una API REST para consultar y gestionar `posts` y `events` (PEC 3), y una aplicación React que consume esa API (PEC 4).

## Base de datos de la PEC 2

| Colección | Descripción | Documentos de ejemplo |
|---|---|---:|
| `users` | Equipo, voluntarios, ponentes, artistas y patrocinadores | 225 |
| `events` | Ediciones y sesiones TEDxGranada, TEDxRealejo, TEDxGranadaSalon y TEDxYouth | 13 |
| `posts` | Entradas del blog | 32 |

### Relaciones

- `events.creadoPor` → `users`
- `events.ponentes.usuario`, `events.patrocinadores.usuario`, `events.equipo.usuario` y `events.programa.ponentes` → `users`
- `posts.autor` → `users`
- `posts.evento` → `events`

### Índices únicos

- `users.email`
- `events.slug`
- `posts.slug`

Los detalles de campos y relaciones están en `schemas/`; los documentos JSON están en `data/`.

### Estructura del repositorio

```text
data/          Documentos de ejemplo (users, events y posts)
schemas/       Descripción de campos y relaciones
seed.js        Importador de datos para MongoDB Atlas
backend/       API REST Node.js, Express y Mongoose
frontend/      Aplicación React con Vite
```

## API de la PEC 3

La API está en `backend/`. Sus responsabilidades están separadas:

```text
backend/
├── src/
│   ├── config/
│   │   ├── db.js
│   │   └── logger.js
│   ├── models/                 User.js, Post.js, Event.js
│   ├── controllers/            controladores de posts y eventos
│   ├── routes/                 rutas de posts y eventos
│   ├── middlewares/            404 y gestor central de errores
│   └── app.js                  configuración de Express
├── server.js                   conexión y arranque local
├── requests.http               pruebas con REST Client
├── tedxgranada-api.postman.json colección para Postman/Thunder Client
├── .env.example
└── package.json
```

### Modelos

- `User`: representa la colección existente `users` y se usa también en las referencias desde posts y eventos. No se expone un CRUD de usuarios.
- `Post`: representa una entrada del blog; referencia a su autor (`User`) y puede referenciar al evento relacionado (`Event`).
- `Event`: representa una edición de TEDxGranada, con lugar, ponentes, programa, patrocinadores y equipo.

### Endpoints

| Método | Ruta | Acción |
|---|---|---|
| GET | `/` | Comprueba que la API responde |
| GET | `/api/posts` | Lista los posts |
| GET | `/api/posts/:id` | Obtiene un post por ID |
| POST | `/api/posts` | Crea un post |
| PUT | `/api/posts/:id` | Actualiza un post |
| DELETE | `/api/posts/:id` | Elimina un post |
| GET | `/api/events` | Lista los eventos |
| GET | `/api/events/:id` | Obtiene un evento por ID |
| POST | `/api/events` | Crea un evento |
| PUT | `/api/events/:id` | Actualiza un evento |
| DELETE | `/api/events/:id` | Elimina un evento |

Las respuestas correctas devuelven los documentos o arrays en JSON. Los errores generales y las rutas inexistentes usan `{ "error": "...", "mensaje": "..." }`; si no existe un post o evento solicitado, la respuesta incluye `{ "mensaje": "..." }`. Un ID con formato inválido devuelve 400; un documento inexistente devuelve 404; un valor único duplicado devuelve 409.

Cada router incluye su propio middleware 404 y gestor de errores; `app.js` conserva ambos como respaldo global para errores anteriores a las rutas y URLs que no pertenecen a los routers.

### Diagrama del flujo

```mermaid
flowchart LR
    Cliente[REST Client o Postman] --> App[Express app]
    App --> Routes[Rutas /api/posts y /api/events]
    Routes --> RouterErrors[404 y gestor de errores del router]
    Routes --> Controllers[Controladores]
    Controllers --> Models[Modelos Mongoose]
    Models --> Atlas[(MongoDB Atlas)]
    App --> GlobalErrors[404 y errores globales de respaldo]
```

## Instalación y ejecución local de la API

Requiere Node.js 18 o posterior.

En PowerShell, desde la raíz del repositorio:

```powershell
cd backend
npm.cmd install
Copy-Item .env.example .env
```

Edita `backend/.env` y añade la URI de tu clúster:

```dotenv
MONGODB_URI=mongodb+srv://USUARIO:CONTRASENA@cluster0.xxxxx.mongodb.net/tedxgranada
```

No escribas credenciales reales en el código ni las subas al repositorio. El `.gitignore` de la raíz excluye `.env` y `node_modules`.

Desde la carpeta `backend`, inicia la API:

```powershell
npm.cmd start
```

El servidor espera a que la conexión con Atlas esté establecida y escucha en `http://localhost:4000` por defecto. Se puede cambiar el puerto con la variable opcional `PORT`.

## Pruebas

1. Deja el servidor ejecutándose en una terminal.
2. Abre `backend/requests.http` en VS Code con la extensión REST Client, o importa `backend/tedxgranada-api.postman.json` en Postman o Thunder Client.
3. La colección de peticiones está preparada para `http://localhost:4000`. Para probar un despliegue, cambia la variable `base` por la URL asignada por Vercel.

Las operaciones POST, PUT y DELETE escriben en la base configurada. Ejecuta las pruebas con datos temporales y completa cada flujo de creación, consulta, actualización y eliminación. El identificador de autor de ejemplo debe existir en la colección `users` de Atlas.

## Variables de entorno

| Variable | Obligatoria | Uso |
|---|---|---|
| `MONGODB_URI` | Sí | Cadena de conexión a MongoDB Atlas |
| `PORT` | No | Puerto local de Express; por defecto `4000` |
| `LOG_LEVEL` | No | Nivel de logging Winston; por defecto `info` |
| `DEBUG` | No | Activa mensajes de diagnóstico; usa `tedxgranada:*` en local |

Hay plantillas `.env.example` en la raíz y en `backend/`: la de la raíz se utiliza con el importador de la PEC 2; la de `backend/`, con la API. Configura los archivos `.env` locales correspondientes sin compartirlos.

La API usa Winston para logs estructurados, `debug` para diagnóstico opcional y Helmet para añadir cabeceras de seguridad HTTP.

## Importar los datos de la PEC 2

Desde la raíz, instala las dependencias, configura `.env` a partir de `.env.example` y ejecuta:

```powershell
npm.cmd install
Copy-Item .env.example .env
node seed.js
```

El importador convierte los identificadores y fechas del JSON al formato MongoDB y crea los índices únicos descritos arriba. **Advertencia:** elimina los documentos existentes de `users`, `events` y `posts` antes de insertar los datos de ejemplo. No lo ejecutes sobre datos que quieras conservar; no afecta a otras colecciones.

## Despliegue en Vercel

La aplicación Express exportada en `backend/server.js` está desplegada en Vercel. Según la [documentación de Express en Vercel](https://vercel.com/docs/frameworks/backend/express), Express puede desplegarse sin configuración adicional cuando Vercel detecta la aplicación.

**URL base:** <https://tedxgranada.vercel.app/>

Endpoints públicos:

- Posts: <https://tedxgranada.vercel.app/api/posts>
- Eventos: <https://tedxgranada.vercel.app/api/events>

Se comprobó que ambos endpoints GET responden con registros en JSON.

Para configurar futuros despliegues:

1. Configura `backend` como **Root Directory**.
2. Añade `MONGODB_URI` a las variables de entorno de Vercel para los entornos que vayas a utilizar.
3. Comprueba en MongoDB Atlas que la configuración de acceso de red permite la conexión desde el despliegue.
4. Despliega y comprueba la URL pública con `/`, `/api/posts` y `/api/events`.

## Frontend React (PEC 4)

La aplicación de `frontend/` consume la API descrita arriba. Los listados se cargan desde MongoDB a través de la API; no se usan arrays locales como fuente de datos.

### Funcionalidades y rutas

| Ruta del frontend | Funcionalidad |
|---|---|
| `/` | Lista eventos desde `GET /api/events`; permite crear, editar y eliminar eventos |
| `/events/new` | Formulario para crear un evento con `POST /api/events`; al guardarlo vuelve al listado |
| `/posts` | Lista publicaciones desde `GET /api/posts` y permite crear con `POST /api/posts` |

El estado compartido de eventos y publicaciones se gestiona con `EventsProvider` y `PostsProvider`, accesibles mediante `useEvents` y `usePosts`; así se reutilizan los datos al navegar sin repetir las peticiones GET. `EventForm` reutiliza el hook `useForm`; el servicio `frontend/src/services/api.js` centraliza las peticiones HTTP. Las páginas se cargan de forma diferida con `lazy` y `Suspense`.

### Ejecutar el frontend en local

Requiere Node.js y npm. Primero, configura y arranca la API siguiendo la sección «Instalación y ejecución local de la API» de este README, usando una base de desarrollo o pruebas para operaciones que escriban datos.

En una segunda terminal de PowerShell, desde la raíz:

```powershell
Set-Location frontend
npm.cmd install
Copy-Item .env.example .env
```

Edita `frontend/.env` para dirigir el frontend a la API local:

```dotenv
VITE_API_URL=http://localhost:4000/api
```

Arranca Vite:

```powershell
npm.cmd run dev
```

Vite muestra la dirección local en la terminal, normalmente `http://localhost:5173`. Si cambias `.env` con Vite en marcha, reinicia el servidor para que lea la nueva variable.

Para comprobar el código y generar la versión de producción:

```powershell
npm.cmd run lint
npm.cmd run build
```

### Variables de entorno del frontend

| Variable | Archivo | Uso |
|---|---|---|
| `VITE_API_URL` | `frontend/.env` | URL base de la API; debe terminar en `/api`. En local usa `http://localhost:4000/api`; en producción usa `https://tedxgranada.vercel.app/api`. |

La plantilla está en `frontend/.env.example`. Para Vercel, configura `VITE_API_URL` en las variables de entorno del proyecto frontend y vuelve a desplegarlo. Las variables `VITE_*` se incluyen en el código que recibe el navegador: no guardes contraseñas ni secretos en ellas. Los archivos `.env` reales no se suben a Git.

### Endpoints usados por el frontend

| Método | Endpoint | Uso |
|---|---|---|
| GET | `/api/events` | Cargar el listado de eventos |
| POST | `/api/events` | Crear un evento |
| PUT | `/api/events/:id` | Guardar cambios de un evento |
| DELETE | `/api/events/:id` | Eliminar un evento |
| GET | `/api/posts` | Cargar el listado de publicaciones |
| POST | `/api/posts` | Crear una publicación |

### Diagrama del flujo PEC 4

```mermaid
flowchart LR
    Persona --> Navegador
    Navegador --> Main[main.jsx]
    Main --> Router[BrowserRouter]
    Router --> App[App.jsx y rutas lazy]
    App --> Home[HomePage]
    App --> Eventos[EventsPage, EventDetailPage y CreateEventPage]
    App --> Publicaciones[PostsPage y PostDetailPage]
    Eventos --> Contexto[EventsProvider y useEvents]
    Publicaciones --> ContextoPosts[PostsProvider y usePosts]
    Eventos --> FormularioEvento[EventForm y useForm]
    Publicaciones --> FormularioPost[PostForm]
    Eventos --> Servicio[services/api.js]
    Publicaciones --> Servicio
    Contexto --> Servicio
    ContextoPosts --> Servicio
    Servicio -->|fetch HTTP| API[API Express de la PEC 3]
    API --> Rutas[Rutas y controladores]
    Rutas --> Modelos[Modelos Mongoose]
    Modelos --> Atlas[(MongoDB Atlas)]
    Atlas -->|JSON| Servicio
    Servicio -->|datos y errores| React[Estado de React]
    React --> Navegador
```

Para desplegar el frontend, crea un proyecto Vercel con `frontend/` como **Root Directory**, configura `VITE_API_URL` con la URL desplegada de la API y comprueba las rutas `/`, `/events`, `/events/new`, `/posts` y las rutas de detalle. El frontend y el backend son proyectos desplegables por separado.

## Notas de seguridad y datos

- Los emails del dataset son ficticios (`@example.com`) y las contraseñas de ejemplo están almacenadas como hashes bcrypt.
- Algunos ponentes, precios, programas y emails se marcan como datos de ejemplo en los documentos.
- Los archivos `.env` reales no se incluyen en el repositorio.
