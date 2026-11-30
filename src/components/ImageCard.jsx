/**
 * Tarjeta individual de Bootstrap 5 para mostrar una imagen, su título y etiquetas.
 */
function ImageCard({ image }) {
  return (
    <div className="col">
      <article className="card h-100 shadow-sm mep-card">
        <img
          src={image.path}
          alt={image.alt}
          className="card-img-top gallery-card-img"
          loading="lazy"
        />
        <div className="card-body d-flex flex-column">
          <h2 className="card-title h5 fw-semibold mb-3">{image.imageName}</h2>
          <div className="mt-auto d-flex flex-wrap gap-1">
            {image.tags.map((tag) => (
              <span key={tag} className="badge mep-tag-badge">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    </div>
  )
}

export default ImageCard
