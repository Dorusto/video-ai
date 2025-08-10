const multer = require('multer');
const path = require('path');
const fs = require('fs');
const config = require('../config/config');

// Ensure upload directory exists
if (!fs.existsSync(config.upload.uploadDir)) {
    fs.mkdirSync(config.upload.uploadDir, { recursive: true });
}

// Configure multer storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, config.upload.uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + '-' + file.originalname);
    }
});

// File filter function
const fileFilter = (req, file, cb) => {
    console.log('File upload attempt:', {
        originalname: file.originalname,
        mimetype: file.mimetype,
        size: file.size
    });

    // Check file extension first (primary validation)
    const fileExtension = path.extname(file.originalname).toLowerCase();
    if (config.upload.allowedExtensions.includes(fileExtension)) {
        console.log('File accepted by extension:', fileExtension);
        cb(null, true);
        return;
    }

    // Check MIME type as fallback
    if (config.upload.allowedVideoTypes.includes(file.mimetype)) {
        console.log('File accepted by MIME type');
        cb(null, true);
        return;
    }

    // Reject file if neither extension nor MIME type is valid
    console.log('File rejected:', file.originalname, 'MIME:', file.mimetype, 'Extension:', fileExtension);
    cb(new Error(`File ${file.originalname} is not a valid video file. Accepted types: ${config.upload.allowedExtensions.join(', ')}`), false);
};

// Create multer instance
const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: config.upload.maxFileSize,
        files: config.upload.maxFiles
    }
});

// Middleware wrapper for error handling
const uploadMiddleware = (req, res, next) => {
    upload.array('videos', config.upload.maxFiles)(req, res, (err) => {
        if (err instanceof multer.MulterError) {
            return res.status(400).json({ 
                error: 'Upload error: ' + err.message 
            });
        } else if (err) {
            return res.status(400).json({ 
                error: err.message 
            });
        }
        next();
    });
};

module.exports = {
    upload,
    uploadMiddleware
};
