import React from 'react';
import EventCard from './EventCard';

export default function EventList({ webinars, onRSVP, onDelete }) {
  return (
    <div>
      {webinars.map(w => (
        <EventCard key={w._id} webinar={w} onRSVP={onRSVP} onDelete={onDelete} />
      ))}
    </div>
  );
}
