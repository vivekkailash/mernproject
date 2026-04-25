import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

export default function EventsPage({ events }) {
  const navigate = useNavigate();

  if (!events || events.length === 0) {
    return (
      <div className="centered-page">
        <Navbar />
        <h2>All Events</h2>
        <p>No events available.</p>
        <button className="btn" onClick={() => navigate("/")}>Back</button>
      </div>
    );
  }

  return (
    <div className="events-page">
      <Navbar />
      <h2>All Events</h2>
      <div className="event-list">
        {events.map((event) => (
          <div key={event._id} className="event-card">
            <p>
              <strong>{event.title}</strong>
            </p>
            <p>{event.description}</p>
            <p>
              <strong>Date:</strong> {new Date(event.dateTime).toLocaleString()}
            </p>
            <div>
              <button
                className="btn"
                onClick={() => navigate("/event", { state: { event } })}
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
