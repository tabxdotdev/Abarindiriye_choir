import React, { useState } from 'react';
import './EventList.css';

const events = [
  {
    id: 1,
    date: '2026-04-25',
    title: 'Spring Concert',
    description: 'A beautiful spring concert featuring the Harmony Choir.',
    location: 'City Hall',
  },
  {
    id: 2,
    date: '2026-03-15',
    title: 'Winter Gala',
    description: 'An elegant evening of music and celebration.',
    location: 'Grand Ballroom',
  },
  {
    id: 3,
    date: '2026-05-10',
    title: 'Mother’s Day Special',
    description: 'A special performance dedicated to mothers.',
    location: 'Community Center',
  },
];

const EventList = () => {
  const [filter, setFilter] = useState('upcoming');

  const today = new Date();
  const filteredEvents = events.filter((event) => {
    const eventDate = new Date(event.date);
    return filter === 'upcoming' ? eventDate >= today : eventDate < today;
  });

  return (
    <div className="event-list">
      <h2>📆 Event List</h2>
      <div className="filters">
        <button
          className={filter === 'upcoming' ? 'active' : ''}
          onClick={() => setFilter('upcoming')}
        >
          Upcoming
        </button>
        <button
          className={filter === 'past' ? 'active' : ''}
          onClick={() => setFilter('past')}
        >
          Past
        </button>
      </div>
      <div className="events">
        {filteredEvents.map((event) => (
          <div key={event.id} className="event-card">
            <h3>{event.title}</h3>
            <p><strong>Date:</strong> {event.date}</p>
            <p><strong>Description:</strong> {event.description}</p>
            <p><strong>Location:</strong> {event.location}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventList;