# TEDxGranada · Frontend React (PEC 4)

Aplicación React que consume la API REST de TEDxGranada (PEC 3). Los eventos y publicaciones que aparecen en la interfaz se obtienen de MongoDB a través de la API.

## Funcionalidades

- Listado de eventos mediante `GET /api/events`.
- Creación, edición y eliminación de eventos mediante `POST`, `PUT` y `DELETE`.
- Listado de publicaciones mediante `GET /api/posts` y creación con `POST /api/posts`.
- Detalles de eventos y publicaciones enlazados desde sus tarjetas.
- Estados de carga y error para las peticiones.
- Componentes reutilizables, rutas de React y un servicio común para las peticiones HTTP.
- Contenido de publicaciones renderizado como Markdown con `react-markdown`.
- Interfaz adaptable a escritorio y móvil, maquetada con Tailwind CSS.

## Rutas

| Ruta | Página |
|---|---|
| `/` | Portada con edición destacada, eventos y publicaciones recientes |
| `/events` | Archivo de eventos |
| `/events/:slug` | Detalle de un evento |
| `/events/new` | Formulario para crear un evento; al guardarlo vuelve al archivo |
| `/posts` | Listado y formulario de creación de publicaciones |
| `/posts/:slug` | Detalle de una publicación |

## Estructura principal

```text
src/
├── components/       Tarjetas, listas, formularios y navegación
├── context/          Estado compartido de eventos y publicaciones
├── hooks/            Hooks de datos, formularios y metadatos
├── pages/            Portada, listados, detalles y formularios
├── services/api.js   Peticiones a la API
├── App.jsx           Rutas con carga diferida y Suspense
└── main.jsx          BrowserRouter y proveedores de datos
```

`EventsProvider` y `PostsProvider` cargan cada colección una sola vez y comparten sus datos entre páginas, evitando repetir los GET al navegar. `useEvents` y `usePosts` permiten acceder a esos estados. `EventForm` usa `useForm` para agrupar los campos, el envío y los errores; `usePageMetadata` actualiza el título y la descripción de cada ruta. `services/api.js` construye las peticiones y utiliza `VITE_API_URL` como dirección base.

Los estilos se construyen con clases de utilidad de Tailwind CSS. La integración con Vite está en `vite.config.js` y los colores compartidos del proyecto se definen en `src/index.css`.

## Requisitos

- Node.js y npm.
- La API de backend en ejecución, con `MONGODB_URI` apuntando a una base de desarrollo o pruebas para las operaciones que modifican datos.

Consulta el README de la raíz para configurar y arrancar el [backend](../README.md).

## Instalación y ejecución local

Desde PowerShell, en la carpeta `frontend/`:

```powershell
npm.cmd install
Copy-Item .env.example .env
```

Edita `frontend/.env` para usar la API local:

```dotenv
VITE_API_URL=http://localhost:4000/api
```

En otra terminal, arranca el backend según las instrucciones del README de la raíz. Después, desde `frontend/`, inicia Vite:

```powershell
npm.cmd run dev
```

Vite muestra la dirección local en la terminal, normalmente `http://localhost:5173`. Si modificas `.env` con Vite en marcha, detén y vuelve a iniciar el servidor para que cargue el cambio.

## Variables de entorno

| Variable | Obligatoria | Valor local | Valor de producción |
|---|---|---|---|
| `VITE_API_URL` | Para desplegar; en local existe un fallback | `http://localhost:4000/api` | `https://tedxgranada.vercel.app/api` |

La plantilla está en `.env.example`. La URL debe incluir el prefijo `/api`; el servicio añade después `/events` o `/posts`. En Vercel, configura `VITE_API_URL` en las variables de entorno del proyecto frontend y vuelve a desplegar.

Las variables que empiezan por `VITE_` se incluyen en el código enviado al navegador. No guardes contraseñas ni secretos en ellas. No subas el archivo `.env`; el `.gitignore` de la raíz lo excluye.

## Endpoints utilizados

| Método | Endpoint | Acción |
|---|---|---|
| GET | `/api/events` | Obtener los eventos |
| POST | `/api/events` | Crear un evento |
| PUT | `/api/events/:id` | Actualizar un evento |
| DELETE | `/api/events/:id` | Eliminar un evento |
| GET | `/api/posts` | Obtener las publicaciones |
| POST | `/api/posts` | Crear una publicación |

La API desplegada está en <https://tedxgranada.vercel.app/>. Para comprobarla directamente, consulta `/api/events` o `/api/posts`.

## Flujo de datos

```mermaid
flowchart LR
    Usuario --> Navegador
    Navegador --> Main[main.jsx]
    Main --> Router[BrowserRouter]
    Router --> App[App.jsx]
    App --> Pages[Páginas React]
    Pages --> Components[Formularios y listas]
    Pages --> UseEvents[useEvents]
    Pages --> UsePosts[usePosts]
    Components --> UseForm[useForm]
    UseEvents --> Context[EventsProvider]
    UsePosts --> PostsContext[PostsProvider]
    Pages --> Service[services/api.js]
    Context --> Service
    PostsContext --> Service
    Service -->|fetch| API[API Express]
    API --> Routes[Rutas y controladores]
    Routes --> Models[Modelos Mongoose]
    Models --> Mongo[(MongoDB Atlas)]
    Mongo -->|respuesta JSON| Service
    Service -->|datos o error| State[Estado de React]
    State --> Navegador
```

## Comprobaciones

Desde `frontend/`, ejecuta:

```powershell
npm.cmd run lint
npm.cmd run build
```

Las pruebas de POST, PUT y DELETE escriben datos. Hazlas únicamente contra una base de desarrollo o pruebas y elimina después los registros temporales. No envíes formularios de prueba a producción.

## Despliegue del frontend

1. Crea un proyecto en Vercel conectado al repositorio y selecciona `frontend/` como **Root Directory**.
2. Configura `VITE_API_URL` con la URL desplegada de la API, incluida la ruta `/api`.
3. Despliega el proyecto y comprueba `/`, `/events`, `/events/new`, `/posts` y las rutas de detalle.

El frontend y la API son proyectos independientes. El backend se configura y despliega según las instrucciones del README de la raíz.

`vercel.json` configura el fallback de la SPA para que las rutas de React también funcionen al abrirlas directamente o al recargar la página.
