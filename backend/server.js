const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const axios = require('axios');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const campaignRoutes = require('./routes/campaignRoutes');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/launchdrive';

// Ensure uploads, sample-vehicles and generated directories exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const sampleVehiclesDir = path.join(__dirname, 'sample-vehicles');
if (!fs.existsSync(sampleVehiclesDir)) {
  fs.mkdirSync(sampleVehiclesDir, { recursive: true });
}

const aiGeneratedDir = path.join(__dirname, '..', 'ai-service', 'generated');
if (!fs.existsSync(aiGeneratedDir)) {
  fs.mkdirSync(aiGeneratedDir, { recursive: true });
}

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static images
app.use('/uploads', express.static(uploadsDir));
app.use('/sample-vehicles', express.static(sampleVehiclesDir));
app.use('/ai-generated', express.static(aiGeneratedDir));

// API Routes
app.use('/api', campaignRoutes);

// Health check endpoint (probes Python AI service too)
app.get('/api/health', async (req, res) => {
  const aiGenerateUrl = process.env.AI_SERVICE_URL || 'http://127.0.0.1:8000/generate';
  const aiHealthUrl = aiGenerateUrl.replace(/\/generate\/?$/, '/health');

  let aiService = {
    online: false,
    pipeline_ready: false,
    engine_mode: 'offline',
    device: 'unknown',
    loading_status: 'AI service unreachable on port 8000'
  };

  try {
    const aiRes = await axios.get(aiHealthUrl, { timeout: 2000 });
    aiService = {
      online: true,
      ...aiRes.data
    };
  } catch (err) {
    aiService.error = err.message;
  }

  res.json({
    status: 'online',
    service: 'LaunchDrive AI Backend',
    mongoStatus: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected (using resilient fallback store)',
    aiService,
    timestamp: new Date()
  });
});

// Root welcome route
app.get('/', (req, res) => {
  res.send('<h1>LaunchDrive AI Backend API</h1><p>API is running. Visit frontend on port 5173.</p>');
});

// Connect to MongoDB with graceful fallback
mongoose
  .connect(MONGODB_URI, {
    serverSelectionTimeoutMS: 3000
  })
  .then(() => {
    console.log(`[LaunchDrive Backend] MongoDB Connected successfully: ${MONGODB_URI}`);
  })
  .catch((err) => {
    console.warn(`[LaunchDrive Backend] MongoDB connection warning: ${err.message}`);
    console.warn(`[LaunchDrive Backend] Operating in resilient local JSON storage mode for seamless presentation & viva testing.`);
  });

// Start Express Server
app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`  LAUNCHDRIVE AI - BACKEND SERVER RUNNING`);
  console.log(`  URL: http://localhost:${PORT}`);
  console.log(`  Endpoints:`);
  console.log(`    POST /api/generate`);
  console.log(`    GET  /api/campaigns`);
  console.log(`    DEL  /api/campaigns/:id`);
  console.log(`=======================================================`);
});
