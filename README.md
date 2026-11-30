# Galería de Imágenes Dinámica (`mi-galeria`)

Aplicación web desarrollada en **React** con **Vite** y **Bootstrap 5** que muestra una galería de imágenes organizada en tarjetas responsivas. Los metadatos se cargan dinámicamente desde un archivo JSON estático local y las imágenes se sirven desde `public/images/`.

## Instalación y ejecución

1. Instalar las dependencias:

```bash
npm install
```

2. Iniciar el servidor de desarrollo:

```bash
npm run dev
```

3. Compilar para producción (opcional):

```bash
npm run build
```

4. Ejecutar el linter (opcional):

```bash
npm run lint
```

## Estructura de componentes

- `src/main.jsx`: Punto de entrada de la aplicación. Importa `bootstrap/dist/css/bootstrap.min.css`, `src/index.css` y renderiza `App`.
- `src/App.jsx`: Componente controlador. Gestiona los estados (`images`, `searchTerm`, `selectedTag`, `isLoading`, `error`), realiza la petición `fetch('/data/images.json')` dentro de `useEffect`, extrae dinámicamente las etiquetas disponibles y calcula el arreglo filtrado sin mutar el estado original.
- `src/components/ImageGallery.jsx`: Componente de vista. Renderiza los estados de interfaz (`isLoading`, `error` y sin resultados), la barra de búsqueda en tiempo real, los botones de filtro por etiquetas (incluyendo `"Todas"`) y la cuadrícula responsiva de Bootstrap 5.
- `src/components/ImageCard.jsx`: Componente presentacional. Renderiza una tarjeta individual de Bootstrap 5 (`card h-100 shadow-sm`) con su imagen (`src` y `alt`), título (`imageName`) y etiquetas (`tags`).

## Consumo del archivo JSON (`public/data/images.json`)

Al iniciar la aplicación, `App.jsx` ejecuta una petición nativa con `fetch('/data/images.json')` dentro de `useEffect`:

1. Verifica que `response.ok` sea verdadero; en caso contrario lanza un error.
2. Parsea la respuesta como JSON y valida que sea un arreglo de objetos con las 4 propiedades obligatorias:
   - `path`: Ruta pública de la imagen desde la raíz (por ejemplo, `/images/imagen-01.svg`).
   - `imageName`: Título visible en la tarjeta y utilizado por el buscador.
   - `alt`: Texto alternativo descriptivo para accesibilidad.
   - `tags`: Arreglo de etiquetas en minúsculas.
3. Si ocurre un error de red o el formato del JSON es inválido, muestra una alerta `alert-danger` en la interfaz.
