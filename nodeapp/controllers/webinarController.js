const Webinar = require('../models/webinarModel');

exports.createWebinar = async (req, res) => {
  const { title, description, dateTime, organizerName, webinarLink } = req.body;

  if (!title || !description || !dateTime || !organizerName || !webinarLink) {
    return res.status(400).json({ error: 'All webinar fields are required.' });
  }
  try {
    const webinar = new Webinar(req.body);
    await webinar.save();
    res.status(201).json(webinar);
  } catch {
    res.status(500).json({ error: 'Failed to create webinar.' });
  }
};

exports.getAllWebinars = async (req, res) => {
  try {
    const webinars = await Webinar.find();
    res.status(200).json(webinars);
  } catch {
    res.status(500).json({ error: 'Error loading webinars.' });
  }
};

exports.rsvpToWebinar = async (req, res) => {
  const { id } = req.params;
  const { attendeeName } = req.body;

  if (!attendeeName) return res.status(400).json({ error: 'Attendee name required.' });

  try {
    const webinar = await Webinar.findById(id);
    if (!webinar) return res.status(404).json({ error: 'Webinar not found.' });

    if (webinar.attendees.includes(attendeeName)) {
      return res.status(409).json({ error: 'Attendee already registered.' });
    }

    webinar.attendees.push(attendeeName);
    await webinar.save();
    res.status(200).json(webinar);
  } catch {
    res.status(500).json({ error: 'RSVP failed.' });
  }
};

exports.deleteWebinar = async (req, res) => {
  const { id } = req.params;

  try {
    const webinar = await Webinar.findByIdAndDelete(id);
    if (!webinar) return res.status(404).json({ error: 'Webinar not found.' });
    res.status(200).json({ message: 'Webinar deleted.' });
  } catch {
    res.status(500).json({ error: 'Delete failed.' });
  }
};
