import { useState } from 'react'
import './Home.css'

export default function Home() {
  const [playingAudio, setPlayingAudio] = useState(null)

  // Featured audio tracks
  const audioTracks = [
    { id: 1, title: 'Amazing Grace', duration: '3:45' },
    { id: 2, title: 'Hallelujah', duration: '4:12' },
    { id: 3, title: 'Silent Night', duration: '3:28' },
  ]

  // Upcoming events
  const events = [
    { id: 1, date: 'May 15, 2026', title: 'Spring Concert', location: 'City Concert Hall' },
    { id: 2, date: 'June 20, 2026', title: 'Summer Festival', location: 'Central Park' },
    { id: 3, date: 'July 10, 2026', title: 'Charity Gala', location: 'Grand Ballroom' },
  ]

  // Gallery images (placeholder URLs)
  const galleryImages = [
    { src: '/assets/images/image1.jpg', alt: 'Image 1' },
    { src: '/assets/images/image2.jpg', alt: 'Image 2' },
    { src: '/assets/images/image1.jpg', alt: 'Image 1' },
    { src: '/assets/images/image2.jpg', alt: 'Image 2' },
    { src: '/assets/images/image1.jpg', alt: 'Image 1' },
    { src: '/assets/images/image2.jpg', alt: 'Image 2' },
  ]

  const toggleAudio = (id) => {
    if (playingAudio === id) {
      setPlayingAudio(null)
    } else {
      setPlayingAudio(id)
    }
  }

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-bg" style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=1200&h=600&fit=crop)',
        }}></div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Voices in Harmony</h1>
          <p className="hero-subtitle">Experience the beauty of choral music</p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Listen Now</button>
            <button className="btn btn-secondary">Upcoming Events</button>
          </div>
        </div>
      </section>

      {/* Featured Audio Section */}
      <section className="audio-section" id="audio">
        <div className="container">
          <h2 className="section-title">Listen to Our Music</h2>
          <div className="audio-cards">
            {audioTracks.map((track) => (
              <div key={track.id} className="audio-card">
                <div className="audio-icon">🎵</div>
                <h3>{track.title}</h3>
                <p className="duration">{track.duration}</p>
                <button
                  className={`play-btn ${playingAudio === track.id ? 'playing' : ''}`}
                  onClick={() => toggleAudio(track.id)}
                >
                  {playingAudio === track.id ? '⏸ Pause' : '▶ Play'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="events-section" id="events">
        <div className="container">
          <h2 className="section-title">Upcoming Events</h2>
          <div className="events-grid">
            {events.map((event) => (
              <div key={event.id} className="event-card">
                <div className="event-date">{event.date}</div>
                <h3 className="event-title">{event.title}</h3>
                <p className="event-location">📍 {event.location}</p>
                <button className="btn btn-tertiary">View Details</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery-section" id="gallery">
        <div className="container">
          <h2 className="section-title">Gallery</h2>
          <div className="gallery-grid">
            {galleryImages.map((img, index) => (
              <div key={index} className="gallery-item">
                <img src={img} alt={`Gallery ${index + 1}`} />
                <div className="gallery-overlay">
                  <span>View</span>
                </div>
              </div>
            ))}
          </div>
          <div className="gallery-action">
            <button className="btn btn-primary">View Full Gallery</button>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-section" id="cta">
        <div className="cta-content">
          <h2>Join Us or Book Us</h2>
          <p>Interested in joining our choir or booking us for your event?</p>
          <button className="btn btn-large">Get in Touch</button>
        </div>
      </section>
    </div>
  )
}