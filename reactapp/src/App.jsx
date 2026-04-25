import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
  useLocation,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import EventsPage from "./components/EventsPage";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./App.css";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught error:", error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <h2>Oops, something went wrong.</h2>
          <pre>{this.state.error?.toString()}</pre>
          <button onClick={() => window.location.reload()}>Reload</button>
        </div>
      );
    }
    return this.props.children;
  }
}

/* Navbar extracted to ./components/Navbar.jsx */

function MainPage({ events, setEvents }) {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const [rsvpEventId, setRsvpEventId] = useState(null);
  const [rsvpName, setRsvpName] = useState("");
  const [rsvpDate, setRsvpDate] = useState(new Date());

  const filteredEvents = events.filter(
    (e) => new Date(e.dateTime).toDateString() === selectedDate.toDateString()
  );

  function openRsvp(eventId) {
    setRsvpEventId(eventId);
    setRsvpName("");
    setRsvpDate(new Date());
    setRsvpOpen(true);
  }

  function submitRsvp() {
    if (!rsvpName.trim()) {
      alert("Please enter your name for RSVP");
      return;
    }
    setEvents((prev) =>
      prev.map((ev) =>
        ev._id === rsvpEventId
          ? {
              ...ev,
              attendeeCount: (ev.attendeeCount || 0) + 1,
              attendees: [
                ...(ev.attendees || []),
                {
                  id: Math.random().toString(36).slice(2),
                  name: rsvpName.trim(),
                  date: rsvpDate.toDateString(),
                },
              ],
            }
          : ev
      )
    );
    setRsvpOpen(false);
  }

  function handleDelete(eventId) {
    setEvents((prev) => prev.filter((ev) => ev._id !== eventId));
  }

  return (
    <div className="main-page">
      <Navbar />
      <h1>Calendar & Event List</h1>
      <button className="btn primary" onClick={() => navigate("/create")}>
        Create Event
      </button>
      <div className="content">
        <div className="calendar-container">
          <Calendar onChange={setSelectedDate} value={selectedDate} />
        </div>
        <div className="event-list">
          <h3>Events on {selectedDate.toDateString()}</h3>
          {filteredEvents.length === 0 ? (
            <p>No events scheduled.</p>
          ) : (
            filteredEvents.map((event) => (
              <div key={event._id} className="event-card">
                <p>
                  <strong>Title:</strong> {event.title}
                </p>
                <p>
                  <strong>Description:</strong> {event.description}
                </p>
                <p>
                  <strong>Organizer:</strong> {event.organizerName}
                </p>
                <p>
                  <strong>Date & Time:</strong>{" "}
                  {new Date(event.dateTime).toLocaleString()}
                </p>
                <p>
                  <strong>Attendee count:</strong> {event.attendeeCount || 0}
                </p>
                <button
                  className="btn"
                  onClick={() => navigate("/event", { state: { event } })}
                >
                  View Details
                </button>{" "}
                <button className="btn" onClick={() => openRsvp(event._id)}>
                  RSVP
                </button>{" "}
                <button
                  className="btn"
                  onClick={() => navigate("/update", { state: { event } })}
                >
                  Update
                </button>{" "}
                <button
                  className="btn danger"
                  onClick={() => handleDelete(event._id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {rsvpOpen && (
        <div className="modal-background">
          <div className="modal-container">
            <h3>RSVP for the Event</h3>
            <input
              type="text"
              placeholder="Enter your name"
              value={rsvpName}
              onChange={(e) => setRsvpName(e.target.value)}
              className="input"
            />
            <label>Select your date:</label>
            <DatePicker
              selected={rsvpDate}
              onChange={(date) => setRsvpDate(date)}
              showTimeSelect
              timeFormat="HH:mm"
              timeIntervals={15}
              dateFormat="MMMM d, yyyy h:mm aa"
              minDate={new Date()}
              className="rsvp-datepicker"
            />
            <div className="modal-buttons">
              <button className="btn primary" onClick={submitRsvp}>
                Submit RSVP
              </button>
              <button className="btn" onClick={() => setRsvpOpen(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function CreateEventPage({ addEvent }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    organizerName: "",
    webinarLink: "",
  });
  const [dateTime, setDateTime] = useState(new Date());

  function handleChange(e) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit() {
    if (!formData.title) {
      alert("Title is required");
      return;
    }
    const newEvent = {
      ...formData,
      _id: Math.random().toString(36).slice(2),
      dateTime: dateTime.toISOString(),
      attendeeCount: 0,
      attendees: [],
    };
    addEvent(newEvent);
    navigate("/event", { state: { event: newEvent } });
  }

  return (
    <div className="create-page">
      <Navbar />
      <h2>Create New Event</h2>
      <input
        name="title"
        placeholder="Title"
        onChange={handleChange}
        className="input"
      />
      <input
        name="description"
        placeholder="Description"
        onChange={handleChange}
        className="input"
      />
      <input
        name="organizerName"
        placeholder="Organizer Name"
        onChange={handleChange}
        className="input"
      />
      <input
        name="webinarLink"
        placeholder="Webinar Link"
        onChange={handleChange}
        className="input"
      />

      <label>Choose Date and Time:</label>
      <DatePicker
        selected={dateTime}
        onChange={setDateTime}
        showTimeSelect
        timeFormat="HH:mm"
        timeIntervals={15}
        dateFormat="MMMM d, yyyy h:mm aa"
        minDate={new Date()}
        className="date-picker"
      />

      <div style={{ marginTop: "20px" }}>
        <button className="btn primary" onClick={handleSubmit}>
          Create
        </button>
      </div>
      <button className="btn" onClick={() => navigate("/")}>
        Back
      </button>
    </div>
  );
}

function UpdateEventPage({ setEvents }) {
  const navigate = useNavigate();
  const location = useLocation();
  const event = location.state?.event;

  const [formData, setFormData] = React.useState({
    title: event?.title || "",
    description: event?.description || "",
    organizerName: event?.organizerName || "",
    webinarLink: event?.webinarLink || "",
  });

  const [dateTime, setDateTime] = React.useState(event ? new Date(event.dateTime) : new Date());

  function handleChange(e) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit() {
    if (!formData.title) {
      alert("Title is required");
      return;
    }
    const updatedEvent = {
      ...event,
      ...formData,
      dateTime: dateTime.toISOString(),
    };
    setEvents((prev) =>
      prev.map((ev) => (ev._id === event._id ? updatedEvent : ev))
    );
    navigate("/");
  }

  if (!event) {
    return (
      <div>
        <p>No event selected to update</p>
        <button onClick={() => navigate("/")}>Back</button>
      </div>
    );
  }

  return (
    <div className="create-page">
      <Navbar />
      <h2>Update Event</h2>
      <input
        name="title"
        onChange={handleChange}
        value={formData.title}
        className="input"
      />
      <input
        name="description"
        onChange={handleChange}
        value={formData.description}
        className="input"
      />
      <input
        name="organizerName"
        onChange={handleChange}
        value={formData.organizerName}
        className="input"
      />
      <input
        name="webinarLink"
        onChange={handleChange}
        value={formData.webinarLink}
        className="input"
      />

      <label>Choose Date and Time:</label>
      <DatePicker
        selected={dateTime}
        onChange={setDateTime}
        showTimeSelect
        timeFormat="HH:mm"
        timeIntervals={15}
        dateFormat="MMMM d, yyyy h:mm aa"
        className="date-picker"
      />

      <div style={{ marginTop: "20px" }}>
        <button className="btn primary" onClick={handleSubmit}>
          Update
        </button>
      </div>
      <button className="btn" onClick={() => navigate("/")}>
        Cancel
      </button>
    </div>
  );
}

function EventDetailPage({ setEvents }) {
  const navigate = useNavigate();
  const location = useLocation();

  const event = location.state?.event;
  const [attendees, setAttendees] = useState(event?.attendees || []);

  useEffect(() => {
    setAttendees(event?.attendees || []);
  }, [event]);

  if (!event) {
    return (
      <div className="centered-page">
        <p>No event data available.</p>
        <button className="btn" onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>
    );
  }

  function handleDeleteAttendee(attendeeId) {
    const updatedAttendees = attendees.filter((att) => att.id !== attendeeId);
    setAttendees(updatedAttendees);

    setEvents((prevEvents) =>
      prevEvents.map((ev) => {
        if (ev._id === event._id) {
          return {
            ...ev,
            attendees: updatedAttendees,
            attendeeCount: updatedAttendees.length,
          };
        }
        return ev;
      })
    );
  }

  return (
    <div className="centered-page">
      <Navbar />
      <h2>Event Details</h2>
      <div className="event-detail-card">
        <p>
          <strong>Title:</strong> {event.title}
        </p>
        <p>
          <strong>Description:</strong> {event.description}
        </p>
        <p>
          <strong>Organizer:</strong> {event.organizerName}
        </p>
        <p>
          <strong>Link:</strong>{" "}
          <a href={event.webinarLink} target="_blank" rel="noopener noreferrer">
            {event.webinarLink}
          </a>
        </p>
        <p>
          <strong>Attendees ({attendees.length}):</strong>
        </p>
        <ul>
          {attendees.length > 0 ? (
            attendees.map((att) => (
              <li key={att.id}>
                {att.name} - {att.date}
                <button
                  className="btn danger tiny"
                  onClick={() => handleDeleteAttendee(att.id)}
                  style={{ marginLeft: "10px" }}
                >
                  Delete
                </button>
              </li>
            ))
          ) : (
            <li>No attendees yet.</li>
          )}
        </ul>
      </div>
      <button className="btn" style={{ marginTop: "20px" }} onClick={() => navigate("/")}>
        Back
      </button>
    </div>
  );
}

export default function App() {
  const [events, setEvents] = useState(() => {
    const storedEvents = localStorage.getItem("events");
    return storedEvents ? JSON.parse(storedEvents) : [];
  });

  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  return (
    <ErrorBoundary>
      <Router>
        <Routes>
          <Route
            path="/"
            element={<MainPage events={events} setEvents={setEvents} />}
          />
          <Route
            path="/create"
            element={<CreateEventPage addEvent={(ev) => setEvents([...events, ev])} />}
          />
          <Route
            path="/events"
            element={<EventsPage events={events} setEvents={setEvents} />}
          />
          <Route
            path="/update"
            element={<UpdateEventPage events={events} setEvents={setEvents} />}
          />
          <Route
            path="/event"
            element={<EventDetailPage events={events} setEvents={setEvents} />}
          />
        </Routes>
      </Router>
    </ErrorBoundary>
  );
}

/* EventsPage extracted to ./components/EventsPage.jsx */