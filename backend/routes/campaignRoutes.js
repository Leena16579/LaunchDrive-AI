const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const campaignController = require('../controllers/campaignController');

// Multer storage configuration for base vehicle image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '..', 'uploads'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `vehicle-base-${uniqueSuffix}${ext}`);
  }
});

// File validation filter for JPG, JPEG, PNG
const fileFilter = (req, file, cb) => {
  const allowedExtensions = ['.jpg', '.jpeg', '.png', '.webp'];
  const ext = path.extname(file.originalname).toLowerCase();

  if (allowedExtensions.includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only JPG, JPEG, and PNG images are allowed.'), false);
  }
};

const upload = multer({
  storage,
  limits: {
    fileSize: 15 * 1024 * 1024 // 15 MB max file size
  },
  fileFilter
});

// Route: POST /api/generate - generate marketing visual
router.post('/generate', (req, res, next) => {
  upload.single('image')(req, res, (err) => {
    if (err) {
      return res.status(400).json({
        success: false,
        message: err.message || 'Invalid file upload'
      });
    }
    return next();
  });
}, campaignController.generateCampaign);

// Route: GET /api/samples - preloaded sample vehicle assets
router.get('/samples', campaignController.getSampleVehicles);

// Route: GET /api/campaigns - fetch all saved campaigns
router.get('/campaigns', campaignController.getCampaigns);

// Route: DELETE /api/campaigns/:id - delete a campaign
router.delete('/campaigns/:id', campaignController.deleteCampaign);

module.exports = router;
