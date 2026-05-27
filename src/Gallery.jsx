import React, { useState } from 'react';
import './Gallery.css';

const Gallery = ({ photos = [], videos = [] }) => {
  const [modalImage, setModalImage] = useState(null);
  const defaultImages = [
    { src: '/assets/images/image1.jpg', alt: 'Image 1' },
    { src: '/assets/images/image2.jpg', alt: 'Image 2' },
    { src: '/assets/images/image1.jpg', alt: 'Image 1' },
    { src: '/assets/images/image2.jpg', alt: 'Image 2' },
  ];
  const uploadedImages = photos.map((photo) => ({ src: photo.url, alt: photo.name }));
  const images = [...uploadedImages, ...defaultImages];

  const openModal = (image) => setModalImage(image);
  const closeModal = () => setModalImage(null);

  return (
    <div className="gallery">
      <h2>Gallery</h2>
      <p>Explore our collection of moments captured in time.</p>
      <div className="gallery-grid">
        {images.map((image, index) => (
          <div key={index} className="gallery-item" onClick={() => openModal(image)}>
            <img src={image.src} alt={image.alt} />
          </div>
        ))}
      </div>
      

      {modalImage && (
        <div className="modal" onClick={closeModal}>
          <img src={modalImage.src} alt={modalImage.alt} />
        </div>
      )}

      <div className="video-section">
        <h3>Video Section</h3>
        {videos.length > 0 ? (
          <div className="uploaded-videos">
            {videos.map((video) => (
              <div key={video.id} className="video-card">
                <video controls width="560">
                  <source src={video.url} type={video.type} />
                </video>
                <p>{video.name}</p>
              </div>
            ))}
          </div>
        ) : (
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/KW6M7DBlVg8"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        )}
      </div>
    </div>
  );

};

export default Gallery;