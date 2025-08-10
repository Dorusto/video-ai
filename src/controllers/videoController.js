const fs = require('fs');
const path = require('path');
const videoService = require('../services/videoService');
const config = require('../config/config');

class VideoController {
    /**
     * Handle video upload and concatenation
     */
    async uploadAndProcess(req, res) {
        try {
            // Validate uploaded files
            if (!req.files || req.files.length < 2) {
                return res.status(400).json({ 
                    error: 'Please upload at least two video files.' 
                });
            }

            // Validate file sizes
            for (let file of req.files) {
                const stats = fs.statSync(file.path);
                if (stats.size === 0) {
                    return res.status(400).json({ 
                        error: 'One of the files is empty. Please upload valid video files.' 
                    });
                }
            }

            // Process videos
            const result = await videoService.concatenateVideos(req.files);

            res.status(200).json({
                message: 'Video processed successfully!',
                downloadLink: result.downloadLink,
                filename: result.filename
            });

        } catch (error) {
            console.error('Processing error:', error);
            res.status(500).json({ 
                error: 'An error occurred during video processing.' 
            });
        }
    }

    /**
     * Handle video download
     */
    async downloadVideo(req, res) {
        try {
            const filename = req.params.filename;
            const filePath = path.join(config.upload.uploadDir, filename);

            if (!fs.existsSync(filePath)) {
                return res.status(404).json({ 
                    error: 'File not found.' 
                });
            }

            res.download(filePath, filename, (err) => {
                if (err) {
                    console.error('Download callback error:', err);
                    // Don't try to send a response here, as headers might already be sent
                }
            });

        } catch (error) {
            console.error('Download error:', error);
            res.status(500).json({ 
                error: 'An error occurred during download.' 
            });
        }
    }

    /**
     * Handle AI video processing (future feature)
     */
    async processWithAI(req, res) {
        try {
            if (!config.ai.enabled) {
                return res.status(400).json({ 
                    error: 'AI processing is not enabled.' 
                });
            }

            const { videoPath, instructions } = req.body;

            if (!videoPath || !instructions) {
                return res.status(400).json({ 
                    error: 'Video path and instructions are required.' 
                });
            }

            const result = await videoService.processWithAI(videoPath, instructions);

            res.status(200).json({
                message: 'AI processing completed successfully!',
                result: result
            });

        } catch (error) {
            console.error('AI processing error:', error);
            res.status(500).json({ 
                error: 'An error occurred during AI processing.' 
            });
        }
    }

    /**
     * Get video information
     */
    async getVideoInfo(req, res) {
        try {
            const filename = req.params.filename;
            const filePath = path.join(config.upload.uploadDir, filename);

            if (!fs.existsSync(filePath)) {
                return res.status(404).json({ 
                    error: 'File not found.' 
                });
            }

            const info = await videoService.getVideoInfo(filePath);

            res.status(200).json({
                filename: filename,
                info: info
            });

        } catch (error) {
            console.error('Video info error:', error);
            res.status(500).json({ 
                error: 'An error occurred while getting video information.' 
            });
        }
    }

    /**
     * Health check endpoint
     */
    async healthCheck(req, res) {
        res.status(200).json({
            status: 'OK',
            timestamp: new Date().toISOString(),
            version: process.env.npm_package_version || '1.0.0',
            ai: {
                enabled: config.ai.enabled
            }
        });
    }
}

module.exports = new VideoController();
