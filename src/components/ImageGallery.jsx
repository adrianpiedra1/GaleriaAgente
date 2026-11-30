import ImageCard from './ImageCard.jsx'

/**
 * Componente de vista: renderiza filtros, estados de UI y la cuadrícula de tarjetas.
 */
function ImageGallery({
  images,
  tags,
  searchTerm,
  onSearchChange,
  selectedTag,
  onTagChange,
  isLoading,
  error,
}) {
  if (isLoading) {
    return (
      <div className="d-flex flex-column align-items-center justify-content-center py-5">
        <div className="spinner-border text-primary mb-3" role="status">
          <span className="visually-hidden">Cargando imágenes...</span>
        </div>
        <p className="text-secondary mb-0">Cargando galería de imágenes...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="alert alert-danger shadow-sm" role="alert">
        <h2 className="h5 alert-heading mb-1">No se pudo cargar la galería</h2>
        <p className="mb-0">{error}</p>
      </div>
    )
  }

  return (
    <>
      <section
        className="card shadow-sm p-3 p-md-4 mb-4 mep-filter-panel"
        aria-label="Controles de búsqueda y filtrado"
      >
        <div className="row g-3 align-items-center">
          <div className="col-12 col-lg-5">
            <div className="input-group">
              <span className="input-group-text bg-white" id="search-addon">
                Buscar
              </span>
              <input
                type="search"
                className="form-control"
                placeholder="Filtrar por título de imagen..."
                aria-label="Buscar imágenes por título"
                aria-describedby="search-addon"
                value={searchTerm}
                onChange={(event) => onSearchChange(event.target.value)}
              />
              {searchTerm && (
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => onSearchChange('')}
                  aria-label="Limpiar búsqueda"
                >
                  Limpiar
                </button>
              )}
            </div>
          </div>

          <div className="col-12 col-lg-7">
            <div
              className="d-flex flex-wrap gap-2 align-items-center"
              role="group"
              aria-label="Filtrar por etiqueta"
            >
              {tags.map((tag) => {
                const isActive = selectedTag === tag
                return (
                  <button
                    key={tag}
                    type="button"
                    className={`btn btn-sm rounded-pill ${
                      isActive ? 'btn-primary' : 'btn-outline-secondary bg-white'
                    }`}
                    aria-pressed={isActive}
                    onClick={() => onTagChange(tag)}
                  >
                    {tag === 'Todas' ? 'Todas' : `#${tag}`}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {images.length === 0 ? (
        <div
          className="alert alert-info d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 shadow-sm"
          role="status"
        >
          <div>
            <strong>Sin resultados:</strong> No se encontraron imágenes que coincidan con los
            filtros aplicados.
          </div>
          <button
            type="button"
            className="btn btn-sm btn-outline-primary flex-shrink-0"
            onClick={() => {
              onSearchChange('')
              onTagChange('Todas')
            }}
          >
            Limpiar filtros
          </button>
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4">
          {images.map((image) => (
            <ImageCard key={image.path} image={image} />
          ))}
        </div>
      )}
    </>
  )
}

export default ImageGallery
