const path = require('path');
const fs = require('fs');
const axios = require('axios');
const FormData = require('form-data');
const mongoose = require('mongoose');
const Campaign = require('../models/Campaign');

// Fallback JSON storage in case MongoDB is offline during local evaluation/viva
const FALLBACK_DIR = path.join(__dirname, '..', 'data');
const FALLBACK_FILE = path.join(FALLBACK_DIR, 'campaigns.json');

const ensureFallbackStorage = () => {
  if (!fs.existsSync(FALLBACK_DIR)) {
    fs.mkdirSync(FALLBACK_DIR, { recursive: true });
  }
  if (!fs.existsSync(FALLBACK_FILE)) {
    fs.writeFileSync(FALLBACK_FILE, JSON.stringify([]));
  }
};

const readFallbackCampaigns = () => {
  try {
    ensureFallbackStorage();
    const data = fs.readFileSync(FALLBACK_FILE, 'utf8');
    return JSON.parse(data || '[]');
  } catch (err) {
    console.error('Error reading fallback campaigns:', err);
    return [];
  }
};

const saveFallbackCampaign = (campaign) => {
  try {
    ensureFallbackStorage();
    const campaigns = readFallbackCampaigns();
    campaigns.unshift(campaign);
    fs.writeFileSync(FALLBACK_FILE, JSON.stringify(campaigns, null, 2));
  } catch (err) {
    console.error('Error saving fallback campaign:', err);
  }
};

const UPLOADS_ROOT = path.resolve(__dirname, '..', 'uploads');
const GENERATED_ROOT = path.resolve(__dirname, '..', '..', 'ai-service', 'generated');
const PROTECTED_SHARED_FILES = new Set(['sample-white-suv.jpg', 'test_output.png']);

const resolveSafeMediaPath = (webPath, expectedPrefix, rootDir) => {
  if (!webPath || typeof webPath !== 'string' || !webPath.startsWith(expectedPrefix)) {
    return null;
  }
  const relativePart = webPath.slice(expectedPrefix.length).replace(/^\/+/, '');
  if (!relativePart || relativePart.includes('..')) {
    return null;
  }
  const baseName = path.basename(relativePart);
  if (PROTECTED_SHARED_FILES.has(baseName)) {
    return null;
  }
  const resolved = path.resolve(rootDir, relativePart);
  if (!resolved.startsWith(rootDir + path.sep)) {
    return null;
  }
  return resolved;
};

const safeUnlinkIfUnused = async (webPath, expectedPrefix, rootDir, remainingCampaigns, fieldName) => {
  const safePath = resolveSafeMediaPath(webPath, expectedPrefix, rootDir);
  if (!safePath) return { skipped: true, reason: 'protected_or_invalid' };

  const isReferenced = remainingCampaigns.some((c) => c[fieldName] === webPath);
  if (isReferenced) return { skipped: true, reason: 'shared_by_other_campaign' };

  try {
    await fs.promises.unlink(safePath);
    return { deleted: true, path: safePath };
  } catch (err) {
    if (err.code === 'ENOENT') {
      return { deleted: false, reason: 'missing' };
    }
    throw err;
  }
};

const deleteFallbackCampaign = (id) => {
  ensureFallbackStorage();
  const campaigns = readFallbackCampaigns();
  const target = campaigns.find((c) => c._id === id || c.id === id) || null;
  if (!target) return { deletedRecord: null, remaining: campaigns };
  const remaining = campaigns.filter((c) => c._id !== id && c.id !== id);
  fs.writeFileSync(FALLBACK_FILE, JSON.stringify(remaining, null, 2));
  return { deletedRecord: target, remaining };
};

const isMongoConnected = () => {
  return mongoose.connection.readyState === 1;
};

// Helper to construct automotive diffusion prompt from configurations
const buildAutomotivePrompt = ({
  vehicleModel,
  vehicleColour,
  trimLevel,
  backgroundEnvironment,
  campaignStyle,
  customPrompt
}) => {
  // Base configuration prompt
  let prompt = `A professional automotive marketing visual of a ${vehicleColour} ${vehicleModel} (${trimLevel} trim), situated in ${backgroundEnvironment}. ${campaignStyle} commercial campaign aesthetic, premium automotive photography, studio rim lighting, realistic reflection on glossy car paint, crisp wheel details, high-end vehicle advertisement`;

  if (customPrompt && customPrompt.trim().length > 0) {
    prompt += `, ${customPrompt.trim()}`;
  }

  return prompt;
};

// @desc    Generate a new vehicle campaign visual via Python AI service
// @route   POST /api/generate
// @access  Public
exports.generateCampaign = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Base vehicle image is required. Please upload a JPG or PNG.'
      });
    }

    const {
      vehicleModel = 'SUV',
      vehicleColour = 'Pearl White',
      trimLevel = 'Premium',
      backgroundEnvironment = 'Modern City',
      campaignStyle = 'Cinematic',
      customPrompt = '',
      aspectRatio = 'auto',
      seed = ''
    } = req.body;

    // Build synthesized prompt
    const finalPrompt = buildAutomotivePrompt({
      vehicleModel,
      vehicleColour,
      trimLevel,
      backgroundEnvironment,
      campaignStyle,
      customPrompt
    });

    console.log(`[LaunchDrive Backend] Forwarding to Python AI Service...`);
    console.log(`[LaunchDrive Backend] Model: ${vehicleModel} | Colour: ${vehicleColour} | Env: ${backgroundEnvironment}`);

    // Prepare multipart form data for Python FastAPI
    const aiServiceUrl = process.env.AI_SERVICE_URL || 'http://127.0.0.1:8000/generate';
    const formData = new FormData();
    formData.append('image', fs.createReadStream(req.file.path), {
      filename: req.file.originalname,
      contentType: req.file.mimetype
    });
    formData.append('prompt', finalPrompt);
    formData.append('colour', vehicleColour);
    formData.append('environment', backgroundEnvironment);
    formData.append('vehicle_model', vehicleModel);
    formData.append('trim_level', trimLevel);
    formData.append('campaign_style', campaignStyle);
    formData.append('custom_prompt', customPrompt);
    formData.append('aspect_ratio', aspectRatio || 'auto');
    if (seed !== undefined && seed !== null && String(seed).trim() !== '') {
      formData.append('seed', String(seed).trim());
    }

    let aiResponse;
    try {
      aiResponse = await axios.post(aiServiceUrl, formData, {
        headers: {
          ...formData.getHeaders()
        },
        timeout: 180000 // 3 minutes timeout for AI generation
      });
    } catch (aiErr) {
      // Remove orphan upload if AI generation failed
      try {
        if (req.file?.path && fs.existsSync(req.file.path)) {
          fs.unlinkSync(req.file.path);
        }
      } catch (cleanupErr) {
        console.warn('[LaunchDrive Backend] Upload cleanup warning:', cleanupErr.message);
      }

      const status = aiErr.response?.status || 502;
      const aiDetail = aiErr.response?.data?.detail || aiErr.response?.data?.message;
      console.error('[LaunchDrive Backend] Error calling Python AI service:', aiDetail || aiErr.message);
      return res.status(status).json({
        success: false,
        message:
          aiDetail ||
          'Could not reach the Python AI service. Make sure FastAPI is running on port 8000 and GEMINI_API_KEY is configured in ai-service/.env.',
        error: aiErr.message
      });
    }

    const {
      generated_filename,
      generated_image_url,
      execution_time_seconds,
      provider,
      model_id,
      aspect_ratio: resolvedAspectRatio,
      seed: resolvedSeed
    } = aiResponse.data;

    // Relative web paths for client access
    const originalImagePath = `/uploads/${req.file.filename}`;
    const generatedImagePath = generated_image_url || `/ai-generated/${generated_filename}`;

    const campaignData = {
      vehicleModel,
      vehicleColour,
      trimLevel,
      backgroundEnvironment,
      campaignStyle,
      customPrompt,
      finalPrompt,
      originalImagePath,
      generatedImagePath,
      generationParameters: {
        provider: provider || 'Google Gemini',
        modelId: model_id || 'gemini-2.5-flash-image',
        aspectRatio: resolvedAspectRatio || aspectRatio || 'auto',
        seed: resolvedSeed !== undefined && resolvedSeed !== null ? Number(resolvedSeed) : (seed ? Number(seed) : undefined),
        executionTimeSeconds: execution_time_seconds ?? null
      },
      createdAt: new Date()
    };

    let savedCampaign;
    if (isMongoConnected()) {
      savedCampaign = await Campaign.create(campaignData);
    } else {
      console.warn('[LaunchDrive Backend] MongoDB not connected; saving to local JSON storage');
      const fallbackDoc = {
        _id: 'local_' + Date.now(),
        ...campaignData
      };
      saveFallbackCampaign(fallbackDoc);
      savedCampaign = fallbackDoc;
    }

    return res.status(201).json({
      success: true,
      message: 'Vehicle campaign visual generated successfully!',
      campaign: savedCampaign
    });
  } catch (error) {
    console.error('[LaunchDrive Backend] generateCampaign error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error while generating visual',
      error: error.message
    });
  }
};

// @desc    Get all saved campaigns
// @route   GET /api/campaigns
// @access  Public
exports.getCampaigns = async (req, res) => {
  try {
    let campaigns = [];
    if (isMongoConnected()) {
      campaigns = await Campaign.find().sort({ createdAt: -1 });
    } else {
      campaigns = readFallbackCampaigns();
    }

    return res.status(200).json({
      success: true,
      count: campaigns.length,
      campaigns
    });
  } catch (error) {
    console.error('[LaunchDrive Backend] getCampaigns error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve campaigns',
      error: error.message
    });
  }
};

// @desc    Delete a campaign by ID and safely clean up unreferenced files
// @route   DELETE /api/campaigns/:id
// @access  Public
exports.deleteCampaign = async (req, res) => {
  try {
    const { id } = req.params;
    let deletedRecord = null;
    let remainingCampaigns = [];

    if (isMongoConnected()) {
      deletedRecord = await Campaign.findByIdAndDelete(id).lean();
      if (!deletedRecord) {
        return res.status(404).json({
          success: false,
          message: 'Campaign not found'
        });
      }
      remainingCampaigns = await Campaign.find({}, 'originalImagePath generatedImagePath').lean();
    } else {
      const result = deleteFallbackCampaign(id);
      deletedRecord = result.deletedRecord;
      remainingCampaigns = result.remaining;
      if (!deletedRecord) {
        return res.status(404).json({
          success: false,
          message: 'Campaign not found'
        });
      }
    }

    const fileCleanup = { original: null, generated: null };
    try {
      fileCleanup.original = await safeUnlinkIfUnused(
        deletedRecord.originalImagePath,
        '/uploads/',
        UPLOADS_ROOT,
        remainingCampaigns,
        'originalImagePath'
      );
      fileCleanup.generated = await safeUnlinkIfUnused(
        deletedRecord.generatedImagePath,
        '/ai-generated/',
        GENERATED_ROOT,
        remainingCampaigns,
        'generatedImagePath'
      );
    } catch (fileErr) {
      console.error('[LaunchDrive Backend] File cleanup error after record delete:', fileErr);
      return res.status(200).json({
        success: true,
        message: 'Campaign deleted from database, but one or more image files could not be removed.',
        fileCleanupWarning: fileErr.message
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Campaign and unreferenced visual files deleted successfully',
      fileCleanup
    });
  } catch (error) {
    console.error('[LaunchDrive Backend] deleteCampaign error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete campaign',
      error: error.message
    });
  }
};

// @desc    Get preloaded sample vehicles for instant studio testing
// @route   GET /api/samples
// @access  Public
exports.getSampleVehicles = (req, res) => {
  const catalog = [
    {
      id: 'studio-sedan',
      name: 'Studio Sedan (Cutout)',
      model: 'Sedan',
      description: 'Best for full paint + background replacement across all 6 scenes',
      imageUrl: '/sample-vehicles/black-sedan-studio.png'
    },
    {
      id: 'audi-coupe',
      name: 'Audi Sportback (Garage)',
      model: 'Custom Model',
      description: 'Metallic silver sportback in moody architectural lighting',
      imageUrl: '/sample-vehicles/white-electric-suv.jpg'
    },
    {
      id: 'ev-roadster',
      name: 'EV Concept (Showroom)',
      model: 'Chery E5',
      description: 'Pearl white aerodynamic concept under gallery spotlights',
      imageUrl: '/sample-vehicles/silver-sedan.jpg'
    },
    {
      id: 'gt-panamera',
      name: 'GT Fastback (Highway)',
      model: 'SUV',
      description: 'Obsidian black grand tourer in highway motion shot',
      imageUrl: '/sample-vehicles/black-sports-suv.jpg'
    }
  ];

  const sampleDir = path.join(__dirname, '..', 'sample-vehicles');
  const available = catalog.filter((item) => {
    const filename = path.basename(item.imageUrl);
    return fs.existsSync(path.join(sampleDir, filename));
  });

  return res.status(200).json({
    success: true,
    samples: available
  });
};
