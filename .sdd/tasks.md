# Lista de Tareas de Ejecución (`tasks.md`)

- [x] **T-01:** Configurar `src/main.jsx` para importar `bootstrap/dist/css/bootstrap.min.css` y limpiar estilos o archivos de plantilla innecesarios (`src/App.css`).
- [x] **T-02:** Crear `public/data/images.json` con exactamente 12 objetos válidos (temática variada: Naturaleza, Ciudad, Tecnología, Vehículos) y crear sus 12 archivos de imagen correspondientes dentro de `public/images/`.
- [x] **T-03:** Crear `src/components/ImageCard.jsx` cumpliendo el diseño de tarjeta Bootstrap 5 (`card h-100 shadow-sm`), atributo `alt` obligatorio y badges para `tags`.
- [x] **T-04:** Crear `src/components/ImageGallery.jsx` implementando el input de búsqueda, el filtro de etiquetas (incluyendo `"Todas"`), el manejo visual de `isLoading`, `error` y `sin resultados`, y el renderizado con `.map()` usando una `key` única.
- [x] **T-05:** Implementar `src/App.jsx` conectando `useEffect` + `fetch('/data/images.json')` (validando `response.ok`), estados con `useState` y el filtrado combinado sin mutar el arreglo original.
- [x] **T-06:** Redactar `README.md` con instrucciones de instalación (`npm install`, `npm run dev`), descripción de los componentes y explicación del consumo del archivo JSON.

## Fase 2: Estética e Identidad Visual (Normativa MEP Costa Rica)
- [x] **T-07:** Crear `src/styles/mep-theme.css` con las variables CSS oficiales del MEP (`#002F6C`, `#CE1126`, `#0072CE`, `#F4F6F9`), tipografía institucional, estilos para el encabezado con franja tricolor, tarjetas limpias y footer oficial, e importarlo en `src/main.jsx`.
- [x] **T-08:** Generar un logotipo vectorial limpio `public/images/logo-mep.svg` con las siglas **MEP** y leyenda *Ministerio de Educación Pública - Costa Rica* para el encabezado institucional.
- [x] **T-09:** Actualizar `src/App.jsx` para incorporar el encabezado institucional oficial del MEP (con logotipo, título del repositorio/galería y franja institucional) y un pie de página (`footer`) acorde a la normativa gráfica.
- [x] **T-10:** Ajustar `src/components/ImageGallery.jsx` y `src/components/ImageCard.jsx` para aplicar las clases y estilos institucionales del MEP (botones de filtro tipo píldora/pestaña institucional, badges en azul oficial y tarjetas con acento superior/borde limpio).
