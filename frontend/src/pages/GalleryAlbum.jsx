
import React, { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import {
  ArrowLeft,
  X,
  Images,
  CalendarDays
} from 'lucide-react';
import galleryAlbums from '../data/galleryAlbums';

function GalleryAlbum() {
  const { albumId } = useParams();
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const album = galleryAlbums.find(
    (item) => item.id === albumId
  );

  if (!album) {
    return <Navigate to="/gallery" replace />;
  }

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

          <p>{album.description}</p>

          <div className="gallery-album-meta">

            <span>
              <Images size={18} />
              {album.photos.length} Photographs
            </span>

            <span>
              <CalendarDays size={18} />
              {album.date}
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

        <div className="gallery-photo-grid">

          {album.photos.map((photo, index) => (
            <button
              className="gallery-photo-card"
              key={index}
              onClick={() => setSelectedPhoto(photo)}
              aria-label={`View photograph ${index + 1}`}
            >
              <img
                src={photo}
                alt={`${album.title} photograph ${index + 1}`}
              />
            </button>
          ))}

        </div>

      </section>

      {selectedPhoto && (
        <div
          className="gallery-lightbox"
          onClick={() => setSelectedPhoto(null)}
        >

          <button
            className="gallery-close"
            onClick={() => setSelectedPhoto(null)}
            aria-label="Close image"
          >
            <X size={26} />
          </button>

          <div
            className="gallery-lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img src={selectedPhoto} alt={album.title} />
          </div>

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
