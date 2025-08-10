const express = require('express');
const router = express.Router();
const videoController = require('../controllers/videoController');
const { uploadMiddleware } = require('../middleware/uploadMiddleware');

// Health check
router.get('/health', videoController.healthCheck);

// Video upload and processing
router.post('/upload', uploadMiddleware, videoController.uploadAndProcess);

// Video download
router.get('/download/:filename', videoController.downloadVideo);

// Get video information
router.get('/info/:filename', videoController.getVideoInfo);

// AI processing (future feature)
router.post('/ai/process', videoController.processWithAI);

module.exports = router;
