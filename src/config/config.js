const path = require('path');

const config = {
    // Server settings
    server: {
        port: process.env.PORT || 5000,
        host: process.env.HOST || 'localhost',
        cors: {
            origin: process.env.CORS_ORIGIN || '*',
            credentials: true
        }
    },

    // File upload settings
    upload: {
        maxFiles: parseInt(process.env.MAX_FILES, 10) || 5,
        maxFileSize: parseInt(process.env.MAX_FILE_SIZE, 10) || 100 * 1024 * 1024, // 100MB
        allowedVideoTypes: [
            'video/mp4', 'video/quicktime', 'video/avi', 'video/mov', 
            'video/wmv', 'video/x-msvideo', 'video/x-ms-wmv', 'application/octet-stream'
        ],
        allowedExtensions: ['.mp4', '.mov', '.avi', '.wmv', '.mkv', '.m4v', '.webm', '.flv'],
        uploadDir: process.env.UPLOAD_DIR || path.join(__dirname, '../../uploads')
    },

    // FFmpeg settings
    ffmpeg: {
        command: process.env.FFMPEG_COMMAND || 'ffmpeg',
        outputFormat: process.env.FFMPEG_OUTPUT_FORMAT || 'mp4',
        codec: process.env.FFMPEG_CODEC || 'copy'
    },

    // AI settings (for future features)
    ai: {
        enabled: process.env.AI_ENABLED === 'true' || false,
        model: process.env.AI_MODEL || 'default',
        apiKey: process.env.AI_API_KEY || null,
        maxProcessingTime: parseInt(process.env.AI_MAX_PROCESSING_TIME, 10) || 300000 // 5 minutes
    },

    // Storage settings
    storage: {
        type: process.env.STORAGE_TYPE || 'local', // local, s3, gcs
        cleanupInterval: parseInt(process.env.CLEANUP_INTERVAL, 10) || 24 * 60 * 60 * 1000, // 24 hours
        maxFileAge: parseInt(process.env.MAX_FILE_AGE, 10) || 7 * 24 * 60 * 60 * 1000 // 7 days
    },

    // Logging
    logging: {
        level: process.env.LOG_LEVEL || 'info',
        file: process.env.LOG_FILE || null
    },

    // Development settings
    development: {
        debug: process.env.NODE_ENV === 'development',
        hotReload: process.env.HOT_RELOAD === 'true' || false
    }
};

module.exports = config;
