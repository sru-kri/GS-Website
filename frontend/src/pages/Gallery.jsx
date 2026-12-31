
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Camera,
  ArrowRight,
  Images,
  CalendarDays,
  Search
} from 'lucide-react';

import galleryAlbums from '../data/galleryAlbums';

function Gallery() {
  const [selectedTenure, setSelectedTenure] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const tenures = [
    ...new Set(
      galleryAlbums
        .map((album) => album.tenure)
        .filter(
          (tenure) => tenure && tenure !== 'To be confirmed'
        )
    )
  ].sort().reverse();

  // Filter albums using both search and tenure.
  const filteredAlbums = galleryAlbums.filter((album) => {
    const matchesTenure =
      selectedTenure === 'all' ||
      album.tenure === selectedTenure;

    const matchesSearch = (album.title || '')
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());

    return matchesTenure && matchesSearch;
  });

  // Featured Memory is independent of the selected tenure.
  const featuredAlbum = galleryAlbums.find(
    (album) => album.isFeatured === true
  );

  return (
    <main className="gallery-page">

      {/* Gallery Hero */}
      <section className="gallery-hero">
        <div className="gallery-hero-content">
          <span className="section-tag">
            MOMENTS THAT MATTER
          </span>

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

      {/* Gallery Introduction */}
      <section className="gallery-intro">
        <div className="gallery-intro-icon">
          <Camera size={30} />
        </div>

        <span className="section-tag">
          LIFE AT GREENSPHERE
        </span>

        <h2>Memories Worth Revisiting</h2>

        <p>
          Every event has a story. Explore our collection of
          event albums and relive the moments through photographs.
        </p>
      </section>

      {/* Featured Memory */}
      {featuredAlbum && (
        <section className="gallery-featured-section">
          <div className="gallery-featured-heading">
            <span className="section-tag">
              LATEST MEMORIES
            </span>

            <h2>A Moment to Remember</h2>
          </div>

          <div className="gallery-featured-card">
            <div className="gallery-featured-image">
              <img
                src={featuredAlbum.cover}
                alt={featuredAlbum.title}
              />
            </div>

            <div className="gallery-featured-content">
              <span className="gallery-featured-label">
                FEATURED ALBUM
              </span>

              <h3>{featuredAlbum.title}</h3>

              <p>{featuredAlbum.description}</p>

              <div className="gallery-featured-meta">
                <span>
                  <CalendarDays size={17} />
                  {featuredAlbum.date}
                </span>

                <span>
                  <Images size={17} />
                  {featuredAlbum.photos?.length || 0} Photographs
                </span>
              </div>

              <Link
                to={`/gallery/${featuredAlbum.id}`}
                className="primary-button"
              >
                Explore Album <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Event Album Collection */}
      <section
        className="gallery-collection"
        id="gallery-albums"
      >
        <div className="gallery-heading">
          <span className="section-tag">OUR MEMORIES</span>

          <h2>Event Albums</h2>

          <p>
            Explore GreenSphere events by searching their names
            or selecting a particular tenure.
          </p>
        </div>

        {/* Search and Tenure Controls */}
        <div className="gallery-toolbar">

          <div className="gallery-search-control">
            <Search size={20} />

            <input
              type="text"
              placeholder="Search event by name..."
              value={searchQuery}
              onChange={(event) =>
                setSearchQuery(event.target.value)
              }
              aria-label="Search event albums by name"
            />
          </div>

          <div className="gallery-tenure-control">
            <CalendarDays size={20} />

            <select
              id="gallery-tenure"
              value={selectedTenure}
              onChange={(event) =>
                setSelectedTenure(event.target.value)
              }
              aria-label="Select tenure"
            >
              <option value="all">All Tenures</option>

              {tenures.map((tenure) => (
                <option value={tenure} key={tenure}>
                  {tenure}
                </option>
              ))}
            </select>
          </div>

        </div>

        {/* Album Heading and Count */}
        <div className="gallery-selected-year">
          <h3>
            {selectedTenure === 'all'
              ? 'All Event Albums'
              : `Events from the ${selectedTenure} Tenure`}
          </h3>

          <span>
            {filteredAlbums.length}{' '}
            {filteredAlbums.length === 1 ? 'Album' : 'Albums'}
          </span>
        </div>

        {/* Album Cards */}
        {filteredAlbums.length > 0 ? (
          <div className="gallery-albums-grid">

            {filteredAlbums.map((album) => (
              <Link
                to={`/gallery/${album.id}`}
                className="gallery-album-card"
                key={album.id}
              >
                <div className="gallery-album-cover">
                  <img
                    src={album.cover}
                    alt={album.title}
                  />

                  <div className="gallery-album-count">
                    <Images size={16} />
                    {album.photos?.length || 0} Photos
                  </div>
                </div>

                <div className="gallery-album-info">
                  <h3>{album.title}</h3>

                  <div className="gallery-album-meta">
                    <span>
                      <CalendarDays size={15} />
                      {album.date}
                    </span>

                    <span className="gallery-album-tenure">
                      {album.tenure}
                    </span>
                  </div>

                  <p>
                    View Album <ArrowRight size={16} />
                  </p>
                </div>
              </Link>
            ))}

          </div>
        ) : (
          <div className="gallery-empty-state">
            <Images size={38} />

            <h3>No Albums Found</h3>

            <p>
              No event albums match your search or selected
              tenure. Try another event name or tenure.
            </p>
          </div>
        )}

      </section>

      {/* Bottom Call to Action */}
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
