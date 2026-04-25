const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const webinarRoutes = require('./routes/webinarRoutes');

const app = express();

app.use(express.json());
app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
}));

app.use('/api/webinars', webinarRoutes);

mongoose.connect('mongodb://127.0.0.1:27017/owms', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('MongoDB connected');
  app.listen(8080, () => console.log('Server running on port 8080'));
}).catch(err => console.error(err));
