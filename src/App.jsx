import { useEffect, useMemo, useState } from 'react'
import ImageGallery from './components/ImageGallery.jsx'

const DEFAULT_TAG = 'Todas'

/**
 * Valida que el catálogo JSON cumpla el contrato de datos esperado.
 */
function isValidImageItem(item) {
  return (
    typeof item === 'object' &&
    item !== null &&
    typeof item.path === 'string' &&
    item.path.trim().length > 0 &&
    !item.path.trim().startsWith('public/') &&
    typeof item.imageName === 'string' &&
    item.imageName.trim().length > 0 &&
    typeof item.alt === 'string' &&
    item.alt.trim().length > 0 &&
    Array.isArray(item.tags) &&
    item.tags.every((tag) => typeof tag === 'string' && tag.trim().length > 0)
  )
}

function App() {
  const [images, setImages] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTag, setSelectedTag] = useState(DEFAULT_TAG)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadImages() {
      setIsLoading(true)
      setError(null)

      try {
        const response = await fetch('/data/images.json', {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Error HTTP ${response.status}: no se pudo cargar el catálogo.`)
        }

        const data = await response.json()

        if (!Array.isArray(data) || !data.every(isValidImageItem)) {
          throw new Error('El formato de /data/images.json no es válido.')
        }

        setImages(data)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(
            err instanceof Error
              ? err.message
              : 'Ocurrió un error inesperado al cargar las imágenes.',
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadImages()

    return () => controller.abort()
  }, [])

  const tags = useMemo(() => {
    const uniqueTags = new Set()
    for (const image of images) {
      for (const tag of image.tags) {
        uniqueTags.add(tag.toLowerCase())
      }
    }
    return [DEFAULT_TAG, ...Array.from(uniqueTags).sort((a, b) => a.localeCompare(b, 'es'))]
  }, [images])

  const filteredImages = useMemo(() => {
    const normalizedQuery = searchTerm.trim().toLowerCase()

    return images.filter((image) => {
      const matchesTag =
        selectedTag === DEFAULT_TAG ||
        image.tags.some((tag) => tag.toLowerCase() === selectedTag)
      const matchesQuery =
        normalizedQuery === '' ||
        image.imageName.toLowerCase().includes(normalizedQuery)

      return matchesTag && matchesQuery
    })
  }, [images, searchTerm, selectedTag])

  return (
    <div className="min-vh-100 d-flex flex-column">
      <div className="mep-tricolor-bar" aria-hidden="true" />
      <header className="mep-header py-3 py-md-4 mb-4">
        <div className="container">
          <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
            <div className="d-flex align-items-center gap-3">
              <img
                src="/images/logo-mep.svg"
                alt="Logotipo institucional del Ministerio de Educación Pública de Costa Rica"
                className="mep-logo"
              />
              <div>
                <h1 className="h3 fw-bold mb-1 text-white">
                  Ministerio de Educación Pública (MEP) - Costa Rica
                </h1>
                <p className="mb-0 text-white-50 small">
                  Dirección de Educación Técnica y Capacidades Emprendedoras · Galería de Recursos
                  Digitales
                </p>
              </div>
            </div>
            {!isLoading && !error && (
              <span className="badge mep-counter-badge align-self-start align-self-md-center px-3 py-2">
                Mostrando {filteredImages.length} de {images.length}
              </span>
            )}
          </div>
        </div>
      </header>

      <main className="container flex-grow-1 pb-5">
        <ImageGallery
          images={filteredImages}
          tags={tags}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedTag={selectedTag}
          onTagChange={setSelectedTag}
          isLoading={isLoading}
          error={error}
        />
      </main>

      <footer className="mep-footer py-3 mt-auto">
        <div className="container d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 small">
          <span>Ministerio de Educación Pública de Costa Rica</span>
          <span>Año lectivo 2026 · Recursos Digitales Educativos</span>
        </div>
      </footer>
    </div>
  )
}

export default App
