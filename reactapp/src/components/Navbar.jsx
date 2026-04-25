import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">Webinar Manager</div>
      <div className="nav-links">
        <NavLink to="/" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>
          Home
        </NavLink>
        <NavLink to="/events" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>
          Events
        </NavLink>
        <NavLink to="/create" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>
          Create Event
        </NavLink>
      </div>
    </nav>
  );
}
