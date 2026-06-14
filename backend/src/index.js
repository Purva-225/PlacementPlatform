require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Basic health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Routes will be added here
// app.use('/api/auth', require('./routes/auth'));
// app.use('/api/interview', require('./routes/interview'));
// app.use('/api/doubt', require('./routes/doubt'));
// app.use('/api/resume', require('./routes/resume'));
// app.use('/api/problems', require('./routes/problems'));
// app.use('/api/roadmap', require('./routes/roadmap'));
// app.use('/api/user', require('./routes/user'));
// app.use('/api/subscribe', require('./routes/subscribe'));

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}`);
});
