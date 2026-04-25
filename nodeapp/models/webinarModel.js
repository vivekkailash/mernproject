const mongoose = require('mongoose');

const WebinarSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  dateTime: { type: Date, required: true },
  organizerName: { type: String, required: true },
  webinarLink: { type: String, required: true },
  attendees: { type: [String], default: [] }
});

module.exports = mongoose.model('Webinar', WebinarSchema);
