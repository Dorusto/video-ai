const express = require('express');
const cors = require('cors');
const path = require('path');
const config = require('./config/config');
const videoRoutes = require('./routes/videoRoutes');

class App {
    constructor() {
        this.app = express();
        this.setupMiddleware();
        this.setupRoutes();
        this.setupErrorHandling();
    }

    setupMiddleware() {
        // CORS configuration
        this.app.use(cors(config.server.cors));

        // Body parsing middleware
        this.app.use(express.json({ limit: '10gb' }));
        this.app.use(express.urlencoded({ extended: true, limit: '10gb' }));

        // Static files (React build)
        this.app.use(express.static(path.join(__dirname, '../client/build')));

        // Request logging
        this.app.use((req, res, next) => {
            console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
            next();
        });
    }

    setupRoutes() {
        // API routes
        this.app.use('/api', videoRoutes);

        // Serve React app for all other routes
        this.app.get('*', (req, res) => {
            res.sendFile(path.join(__dirname, '../client/build', 'index.html'));
        });
    }

    setupErrorHandling() {
        // Global error handler
        this.app.use((error, req, res, next) => {
            console.error('Global error handler:', error);
            res.status(500).json({
                error: 'Internal server error',
                message: config.development.debug ? error.message : 'Something went wrong'
            });
        });

        // 404 handler
        this.app.use((req, res) => {
            res.status(404).json({
                error: 'Route not found'
            });
        });
    }

    start() {
        return new Promise((resolve) => {
            const server = this.app.listen(config.server.port, config.server.host, () => {
                console.log(`🚀 Server running at http://${config.server.host}:${config.server.port}`);
                console.log(`📁 Upload directory: ${config.upload.uploadDir}`);
                console.log(`🤖 AI processing: ${config.ai.enabled ? 'Enabled' : 'Disabled'}`);
                console.log(`🔧 Environment: ${process.env.NODE_ENV || 'development'}`);
                resolve(server);
            });

            // Graceful shutdown
            process.on('SIGTERM', () => {
                console.log('SIGTERM received, shutting down gracefully');
                server.close(() => {
                    console.log('Process terminated');
                });
            });
        });
    }
}

module.exports = App;
