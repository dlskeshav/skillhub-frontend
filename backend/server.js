require('dotenv').config();
const express = require('express');
const cors = require('cors');
const http = require('http');
const socketIO = require('socket.io');
const connectDB = require('./config/db');

// Import routes
const authRoutes = require('./routes/auth');
const companyRoutes = require('./routes/company');
const applicantRoutes = require('./routes/applicant');
const assessmentRoutes = require('./routes/assessment');
const adminRoutes = require('./routes/admin');
const jobsRoutes = require('./routes/jobs');

const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  },
});

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Attach io object to requests for real-time updates
app.use((req, res, next) => {
  req.io = io;
  next();
});

// Serve uploaded files
app.use('/uploads', express.static('uploads'));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/company', companyRoutes);
app.use('/api/applicant', applicantRoutes);
app.use('/api/assessment', assessmentRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/jobs', jobsRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ success: true, message: 'Server is running' });
});

// Socket.IO Events
io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  // Join job room for real-time updates
  socket.on('joinJob', (jobId) => {
    socket.join(`job-${jobId}`);
    console.log(`Client ${socket.id} joined job ${jobId}`);
  });

  // Leave job room
  socket.on('leaveJob', (jobId) => {
    socket.leave(`job-${jobId}`);
    console.log(`Client ${socket.id} left job ${jobId}`);
  });

  // Handle notifications
  socket.on('notifySubmission', (data) => {
    io.to(`job-${data.jobId}`).emit('submissionNotification', data);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;
