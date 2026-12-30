
import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, ArrowRight, Images } from 'lucide-react';
import galleryAlbums from '../data/galleryAlbums';

function Gallery() {
  return (
    <main className="gallery-page">

      <section className="gallery-hero">
        <div className="gallery-hero-content">
          <span className="section-tag">MOMENTS THAT MATTER</span>
          <h1>Our Gallery</h1>
          <p>
            Explore the events, experiences and memories that
            make GreenSphere special.
          </p>
          <a href="#gallery-albums" className="primary-button">
            Explore Albums <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <section className="gallery-intro">
        <div className="gallery-intro-icon">
          <Camera size={30} />
        </div>
        <span className="section-tag">LIFE AT GREENSPHERE</span>
        <h2>Memories Worth Revisiting</h2>
        <p>
          Every event has a story. Explore our collection of
          event albums and relive the moments through photographs.
        </p>
      </section>

      <section className="gallery-collection" id="gallery-albums">
        <div className="gallery-heading">
          <span className="section-tag">OUR MEMORIES</span>
          <h2>Event Albums</h2>
          <p>
            Select an album to explore photographs from that event.
          </p>
        </div>

        <div className="gallery-albums-grid">
          {galleryAlbums.map((album) => (
            <Link
              to={`/gallery/${album.id}`}
              className="gallery-album-card"
              key={album.id}
            >
              <div className="gallery-album-cover">
                <img src={album.cover} alt={album.title} />

                <div className="gallery-album-count">
                  <Images size={16} />
                  {album.photos.length} Photos
                </div>
              </div>

              <div className="gallery-album-info">
                <span>{album.date}</span>
                <h3>{album.title}</h3>
                <p>View Album <ArrowRight size={16} /></p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="gallery-bottom">
        <h2>Be Part of Our Story</h2>
        <p>
          Join our activities and create memorable experiences
          with the GreenSphere community.
        </p>
        <Link to="/get-involved" className="primary-button">
          Get Involved <ArrowRight size={18} />
        </Link>
      </section>

    </main>
  );
}

export default Gallery;
