import React, { useState } from 'react';

export default function EventCard({ webinar, onRSVP, onDelete }) {
  const [attendeeName, setAttendeeName] = useState('');

  const handleRSVP = () => {
    if (!attendeeName.trim()) {
      alert('Enter your name');
      return;
    }
    onRSVP(webinar._id, attendeeName);
    setAttendeeName('');
  };

  return (
    <div className="event-card">
      <h3>Title: {webinar.title}</h3>
      <p>Description: {webinar.description}</p>
      <p>Date and Time: {new Date(webinar.dateTime).toLocaleString()}</p>
      <p>Organizer: {webinar.organizerName}</p>
      <p>Link: <a href={webinar.webinarLink} target="_blank" rel="noopener noreferrer">{webinar.webinarLink}</a></p>
      <p>Attendees: {webinar.attendees.length}</p>
      <input value={attendeeName} onChange={e => setAttendeeName(e.target.value)} placeholder="Your Name" />
      <button onClick={handleRSVP}>RSVP</button>
      <button onClick={() => onDelete(webinar._id)}>Delete</button>
    </div>
  );
}
