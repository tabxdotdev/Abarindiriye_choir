import React, { useState } from 'react';
import './ContactForm.css';

const ContactForm = ({ onContactSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [statusMessage, setStatusMessage] = useState('');
  const contactEmail = 'kamigishatabitha2004@gmail.com';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onContactSubmit) {
      onContactSubmit({
        ...formData,
        submittedAt: new Date().toLocaleString(),
      });
    }
    setStatusMessage(`Thank you! Your message has been received and will be sent to ${contactEmail} once the backend is connected.`);
    setFormData({ name: '', email: '', message: '' });

    // If you want the form to actually send somewhere,
    // you need to connect this to a backend API or email service.
  };

  return (
    <div className="contact-form">
      <h2>Contact Us</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Name:
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Email:
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Message:
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
          />
        </label>
        <button type="submit">Submit</button>
      </form>
      {statusMessage && <p className="status-message">{statusMessage}</p>}
      <p className="contact-note">Current recipient: <strong>{contactEmail}</strong>. This form is not yet connected to Gmail.</p>
    </div>
  );
};

export default ContactForm;