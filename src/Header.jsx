import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Correct import for Link
import './Header.css'

export default function Header({ isAdmin, onLogin, onLogout }) {
  const navigate = useNavigate()
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [adminUsername, setAdminUsername] = useState('')
  const [adminPassword, setAdminPassword] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    // Simple demo - validate credentials against the admin user
    if (adminUsername === 'Kamigisha Tabita' && adminPassword === 'Tabita2004') {
      onLogin()
      navigate('/dashboard')
      setShowLoginModal(false)
      setAdminUsername('')
      setAdminPassword('')
    } else {
      alert('Invalid admin credentials')
    }
  }

  const handleLogout = () => {
    onLogout()
  }

  return (
    <>
      <header className="header">
        <div className="header-container">
          <div className="logo">
            <h1>🎵 Harmony Choir</h1>
          </div>
          <nav className="nav">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/about" className="nav-link">About</Link>
            <Link to="/gallery" className="nav-link">Gallery</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
            {isAdmin && <Link to="/dashboard" className="nav-link">Dashboard</Link>}
            {isAdmin && <Link to="/messages" className="nav-link">Messages</Link>}
            {isAdmin && <Link to="/manage-events" className="nav-link">Events</Link>}
            {isAdmin ? (
              <button className="btn-admin" onClick={handleLogout}>
                Logout
              </button>
            ) : (
              <button className="btn-login" onClick={() => setShowLoginModal(true)}>
                Admin
              </button>
            )}
          </nav>
        </div>
      </header>

      {showLoginModal && (
        <div className="modal-overlay" onClick={() => setShowLoginModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Admin Login</h2>
            <form onSubmit={handleLogin}>
              <input
                type="text"
                placeholder="Username"
                value={adminUsername}
                onChange={(e) => setAdminUsername(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                required
              />
              <button type="submit" className="btn-submit">Login</button>
            </form>
            <button className="btn-close" onClick={() => setShowLoginModal(false)}>✕</button>
          </div>
        </div>
      )}
    </>
  )
}