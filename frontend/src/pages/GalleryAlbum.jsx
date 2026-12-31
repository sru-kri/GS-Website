
import React, { useEffect, useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  X,
  Images,
  CalendarDays,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import galleryAlbums from '../data/galleryAlbums';

function GalleryAlbum() {
  const { albumId } = useParams();
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null);

  const album = galleryAlbums.find(
    (item) => item.id === albumId
  );

  if (!album) {
    return <Navigate to="/gallery" replace />;
  }

  const photos = album.photos || [];
  const hasSelectedPhoto = selectedPhotoIndex !== null;
  const selectedPhoto = hasSelectedPhoto
    ? photos[selectedPhotoIndex]
    : null;

  const showPreviousPhoto = () => {
    setSelectedPhotoIndex((currentIndex) =>
      currentIndex > 0 ? currentIndex - 1 : currentIndex
    );
  };

  const showNextPhoto = () => {
    setSelectedPhotoIndex((currentIndex) =>
      currentIndex < photos.length - 1
        ? currentIndex + 1
        : currentIndex
    );
  };

  const closeLightbox = () => {
    setSelectedPhotoIndex(null);
  };

  useEffect(() => {
    if (!hasSelectedPhoto) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeLightbox();
      }

      if (event.key === 'ArrowLeft') {
        setSelectedPhotoIndex((currentIndex) =>
          currentIndex > 0 ? currentIndex - 1 : currentIndex
        );
      }

      if (event.key === 'ArrowRight') {
        setSelectedPhotoIndex((currentIndex) =>
          currentIndex < photos.length - 1
            ? currentIndex + 1
            : currentIndex
        );
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [hasSelectedPhoto, photos.length]);

  return (
    <main className="gallery-album-page">

      <section className="gallery-album-hero">
        <div className="gallery-album-hero-content">

          <Link to="/gallery" className="gallery-back-link">
            <ArrowLeft size={18} />
            Back to Gallery
          </Link>

          <span className="section-tag">
            GREENSPHERE MEMORIES
          </span>

          <h1>{album.title}</h1>

          <p>
            {album.description}
          </p>

          <div className="gallery-album-meta">

            <span>
              <Images size={18} />
              {photos.length} Photographs
            </span>

            <span>
              <CalendarDays size={18} />
              {album.date || 'Date to be confirmed'}
            </span>

            <span className="gallery-album-tenure">
              Tenure: {album.tenure || 'To be confirmed'}
            </span>

          </div>

        </div>
      </section>

      <section className="gallery-album-photos">

        <div className="gallery-album-heading">
          <span className="section-tag">
            EVENT PHOTOGRAPHS
          </span>

          <h2>Moments from {album.title}</h2>

          <p>
            A collection of memories captured during this event.
            Select a photograph to view it in a larger size.
          </p>
        </div>

        {photos.length > 0 ? (
          <div className="gallery-photo-grid">

            {photos.map((photo, index) => (
              <button
                className="gallery-photo-card"
                key={`${album.id}-${index}`}
                onClick={() => setSelectedPhotoIndex(index)}
                aria-label={`View photograph ${index + 1}`}
                type="button"
              >
                <img
                  src={photo}
                  alt={`${album.title} photograph ${index + 1}`}
                  loading="lazy"
                />
              </button>
            ))}

          </div>
        ) : (
          <div className="gallery-empty-state">
            <Images size={42} />
            <h3>Photographs coming soon</h3>
            <p>
              Photos from this event will be added here.
            </p>
          </div>
        )}

      </section>

      {hasSelectedPhoto && selectedPhoto && (
        <div
          className="gallery-lightbox"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Photograph viewer"
        >

          <button
            className="gallery-close"
            onClick={closeLightbox}
            aria-label="Close image"
            type="button"
          >
            <X size={26} />
          </button>

          {selectedPhotoIndex > 0 && (
            <button
              className="gallery-lightbox-nav gallery-lightbox-prev"
              onClick={(event) => {
                event.stopPropagation();
                showPreviousPhoto();
              }}
              aria-label="Previous photograph"
              type="button"
            >
              <ChevronLeft size={30} />
            </button>
          )}

          <div
            className="gallery-lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedPhoto}
              alt={`${album.title} photograph ${selectedPhotoIndex + 1}`}
            />

            <div className="gallery-lightbox-caption">
  <span>{album.title}</span>
  <span>
    {selectedPhotoIndex + 1} of {photos.length}
  </span>
</div>
          </div>

          {selectedPhotoIndex < photos.length - 1 && (
            <button
              className="gallery-lightbox-nav gallery-lightbox-next"
              onClick={(event) => {
                event.stopPropagation();
                showNextPhoto();
              }}
              aria-label="Next photograph"
              type="button"
            >
              <ChevronRight size={30} />
            </button>
          )}

        </div>
      )}

      <section className="gallery-album-footer">

        <Link to="/gallery" className="primary-button">
          <ArrowLeft size={18} />
          Explore All Albums
        </Link>

      </section>

    </main>
  );
}

export default GalleryAlbum;
