import Header from './Header'
import Home from './Home'
import Footer from './Footer'
import AboutUs from './AboutUs'
import Gallery from './Gallery'
import LoginPage from './LoginPage'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import './App.css'
import ContactForm from './ContactForm';

function Dashboard({ photos, videos, onAddPhoto, onAddVideo, messageCount }) {
  const [photoFile, setPhotoFile] = useState(null);
  const [videoFile, setVideoFile] = useState(null);
  const [uploadMessage, setUploadMessage] = useState('');
  const [videoUploadMessage, setVideoUploadMessage] = useState('');
  const photoInputRef = useRef(null);
  const videoInputRef = useRef(null);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0] || null;
    setPhotoFile(file);
    if (file) {
      onAddPhoto(file);
      setUploadMessage(`Uploaded ${file.name}`);
      // clear input so same file can be selected again if needed
      e.target.value = '';
      setPhotoFile(null);
    }
  };

  const handleVideoChange = (e) => {
    const file = e.target.files[0] || null;
    setVideoFile(file);
    if (file) {
      onAddVideo(file);
      setVideoUploadMessage(`Uploaded ${file.name}`);
      e.target.value = '';
      setVideoFile(null);
    }
  };

  return (
    <div className="dashboard admin-page">
      <h2>Admin Dashboard</h2>
      <p>Welcome, admin. Use this page to upload photos and videos for the choir.</p>
      <div className="admin-summary">
        <span>Uploaded photos: {photos.length}</span>
        <span>Uploaded videos: {videos.length}</span>
        <span>Messages received: {messageCount}</span>
      </div>

      <div className="upload-sections">
        <section className="upload-block">
          <h3>Upload a Photo</h3>
          <input ref={photoInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handlePhotoChange} />
          <button type="button" className="btn btn-secondary" onClick={() => photoInputRef.current && photoInputRef.current.click()}>Choose Photo</button>
          {uploadMessage && <p className="upload-message">{uploadMessage}</p>}
        </section>

        <section className="upload-block">
          <h3>Upload a Video</h3>
          <input ref={videoInputRef} type="file" accept="video/*" style={{ display: 'none' }} onChange={handleVideoChange} />
          <button type="button" className="btn btn-secondary" onClick={() => videoInputRef.current && videoInputRef.current.click()}>Choose Video</button>
          {videoUploadMessage && <p className="upload-message">{videoUploadMessage}</p>}
        </section>
      </div>

      {photos.length > 0 && (
        <div className="uploaded-gallery">
          <h3>Uploaded Photos</h3>
          <div className="gallery-grid">
            {photos.map((photo) => (
              <div key={photo.id} className="gallery-item">
                <img src={photo.url} alt={photo.name} />
                <span>{photo.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {videos.length > 0 && (
        <div className="uploaded-gallery">
          <h3>Uploaded Videos</h3>
          <div className="gallery-grid">
            {videos.map((video) => (
              <div key={video.id} className="gallery-item">
                <video controls width="320">
                  <source src={video.url} type={video.type} />
                </video>
                <span>{video.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function MessagesPage({ messages }) {
  return (
    <div className="messages-page admin-page">
      <h2>Messages</h2>
      {messages.length === 0 ? (
        <p>No messages have been submitted yet.</p>
      ) : (
        <div className="message-list">
          {messages.map((message) => (
            <div key={message.id} className="message-card">
              <p><strong>{message.name}</strong> ({message.email})</p>
              <p>{message.message}</p>
              <p className="message-time">Submitted: {message.submittedAt}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ManageEventsPage() {
  return (
    <div className="manage-events-page admin-page">
      <h2>Manage Events</h2>
      <p>This page will allow event administration once the backend is connected.</p>
    </div>
  );
}

function App() {
  const loadStorageItem = (key) => {
    if (typeof window === 'undefined') return [];
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  };

  const loadBool = (key) => {
    if (typeof window === 'undefined') return false;
    try {
      return localStorage.getItem(key) === 'true';
    } catch {
      return false;
    }
  };

  const [isLoggedIn, setIsLoggedIn] = useState(() => loadBool('isLoggedIn'));
  const [uploadedPhotos, setUploadedPhotos] = useState(() => loadStorageItem('choir-photos'));
  const [uploadedVideos, setUploadedVideos] = useState(() => loadStorageItem('choir-videos'));
  const [contactMessages, setContactMessages] = useState(() => loadStorageItem('choir-messages'));

  useEffect(() => {
    localStorage.setItem('choir-photos', JSON.stringify(uploadedPhotos));
  }, [uploadedPhotos]);

  useEffect(() => {
    localStorage.setItem('choir-videos', JSON.stringify(uploadedVideos));
  }, [uploadedVideos]);

  useEffect(() => {
    localStorage.setItem('choir-messages', JSON.stringify(contactMessages));
  }, [contactMessages]);

  const addPhoto = (file) => {
    const reader = new FileReader();
    reader.onload = () => {
      const url = reader.result;
      setUploadedPhotos((prev) => [
        ...prev,
        { id: Date.now() + Math.random(), name: file.name, url, type: file.type },
      ]);
    };
    reader.readAsDataURL(file);
  };

  const addVideo = (file) => {
    const reader = new FileReader();
    reader.onload = () => {
      const url = reader.result;
      setUploadedVideos((prev) => [
        ...prev,
        { id: Date.now() + Math.random(), name: file.name, url, type: file.type },
      ]);
    };
    reader.readAsDataURL(file);
  };

  const handleContactSubmit = (messageData) => {
    setContactMessages((prev) => [messageData, ...prev]);
  };

  useEffect(() => {
    try {
      localStorage.setItem('isLoggedIn', isLoggedIn ? 'true' : 'false');
    } catch {}
  }, [isLoggedIn]);

  return (
    <Router>
      <>
        <Header isAdmin={isLoggedIn} onLogin={() => setIsLoggedIn(true)} onLogout={() => setIsLoggedIn(false)} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs photos={uploadedPhotos} />} />
          <Route path="/gallery" element={<Gallery photos={uploadedPhotos} videos={uploadedVideos} />} />
          <Route path="/login" element={<LoginPage onLogin={() => setIsLoggedIn(true)} />} />
          <Route path="/contact" element={<ContactForm onContactSubmit={handleContactSubmit} />} />
          {isLoggedIn && (
            <>
              <Route
                path="/dashboard"
                element={
                  <Dashboard
                    photos={uploadedPhotos}
                    videos={uploadedVideos}
                    onAddPhoto={addPhoto}
                    onAddVideo={addVideo}
                    messageCount={contactMessages.length}
                  />
                }
              />
              <Route path="/messages" element={<MessagesPage messages={contactMessages} />} />
              <Route path="/manage-events" element={<ManageEventsPage />} />
            </>
          )}
        </Routes>
        <Footer />
      </>
    </Router>
  );
}

export default App