import React, { useState } from 'react';

export default function EventForm({ onCreate }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dateTime: '',
    organizerName: '',
    webinarLink: ''
  });

  const handleChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});

  const handleSubmit = async (e) => {
    e.preventDefault();
    onCreate(formData);
    setFormData({
      title: '',
      description: '',
      dateTime: '',
      organizerName: '',
      webinarLink: ''
    });
  };

  return (
    <form onSubmit={handleSubmit} className="form-card">
      <h2>Create Webinar</h2>
      <input name="title" value={formData.title} onChange={handleChange} placeholder="Webinar Title" required />
      <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description" rows={4} required />
      <input type="datetime-local" name="dateTime" value={formData.dateTime} onChange={handleChange} required />
      <input name="organizerName" value={formData.organizerName} onChange={handleChange} placeholder="Organizer Name" required />
      <input name="webinarLink" value={formData.webinarLink} onChange={handleChange} placeholder="Webinar Link" required />
      <button type="submit">Create</button>
    </form>
  );
}
