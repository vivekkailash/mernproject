const BASE_URL = 'http://localhost:8080/api/webinars';

export const fetchWebinars = async () => {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error('Failed to load webinars');
  return res.json();
};

export const createWebinar = async (webinar) => {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(webinar)
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Failed to create webinar');
  }
  return res.json();
};

export const rsvpWebinar = async (id, attendeeName) => {
  const res = await fetch(`${BASE_URL}/${id}/rsvp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ attendeeName }),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Failed to RSVP');
  }
  return res.json();
};

export const deleteWebinar = async (id) => {
  const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete webinar');
  return res.json();
};
