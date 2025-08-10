const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');
const config = require('../config/config');

class VideoService {
    constructor() {
        this.ffmpegCommand = config.ffmpeg.command;
        this.outputFormat = config.ffmpeg.outputFormat;
        this.codec = config.ffmpeg.codec;
    }

    /**
     * Concatenate multiple video files
     * @param {Array} files - Array of file objects with path and filename
     * @returns {Promise<Object>} - Result with output filename and path
     */
    async concatenateVideos(files) {
        return new Promise((resolve, reject) => {
            try {
                const outputFileName = `output-${Date.now()}.${this.outputFormat}`;
                const outputPath = path.join(config.upload.uploadDir, outputFileName);

                // Create temporary file list for FFmpeg
                const fileListPath = path.join(config.upload.uploadDir, `filelist-${Date.now()}.txt`);
                const fileList = files.map(file => `file '${file.filename}'`).join('\n');
                fs.writeFileSync(fileListPath, fileList);

                // Build FFmpeg command
                const ffmpegCommand = `${this.ffmpegCommand} -f concat -safe 0 -i "${fileListPath}" -c ${this.codec} -y "${outputPath}"`;

                console.log('Executing FFmpeg command:', ffmpegCommand);

                exec(ffmpegCommand, (error, stdout, stderr) => {
                    // Clean up temporary file
                    try {
                        fs.unlinkSync(fileListPath);
                    } catch (e) {
                        console.log('Could not delete temp file:', e.message);
                    }

                    if (error) {
                        console.error(`FFmpeg error: ${stderr}`);
                        reject(new Error(`Video processing failed: ${stderr}`));
                        return;
                    }

                    console.log(`Video processed successfully: ${outputFileName}`);
                    resolve({
                        filename: outputFileName,
                        path: outputPath,
                        downloadLink: `/api/download/${outputFileName}`
                    });
                });

            } catch (error) {
                reject(new Error(`Video processing setup failed: ${error.message}`));
            }
        });
    }

    /**
     * Process video with AI instructions (future feature)
     * @param {string} videoPath - Path to input video
     * @param {string} instructions - AI instructions for editing
     * @returns {Promise<Object>} - Result with processed video
     */
    async processWithAI(videoPath, instructions) {
        if (!config.ai.enabled) {
            throw new Error('AI processing is not enabled');
        }

        // TODO: Implement AI video processing
        // This will be extended with AI capabilities
        console.log('AI processing requested:', { videoPath, instructions });
        
        return new Promise((resolve, reject) => {
            // Placeholder for AI processing
            reject(new Error('AI processing not yet implemented'));
        });
    }

    /**
     * Validate video file
     * @param {string} filePath - Path to video file
     * @returns {Promise<boolean>} - Whether file is valid
     */
    async validateVideo(filePath) {
        return new Promise((resolve) => {
            const command = `${this.ffmpegCommand} -v quiet -print_format json -show_format "${filePath}"`;
            
            exec(command, (error, stdout) => {
                if (error) {
                    resolve(false);
                } else {
                    try {
                        const info = JSON.parse(stdout);
                        resolve(info.format && info.format.duration);
                    } catch (e) {
                        resolve(false);
                    }
                }
            });
        });
    }

    /**
     * Get video information
     * @param {string} filePath - Path to video file
     * @returns {Promise<Object>} - Video metadata
     */
    async getVideoInfo(filePath) {
        return new Promise((resolve, reject) => {
            const command = `${this.ffmpegCommand} -v quiet -print_format json -show_format -show_streams "${filePath}"`;
            
            exec(command, (error, stdout) => {
                if (error) {
                    reject(new Error(`Failed to get video info: ${error.message}`));
                    return;
                }

                try {
                    const info = JSON.parse(stdout);
                    resolve(info);
                } catch (e) {
                    reject(new Error('Failed to parse video info'));
                }
            });
        });
    }
}

module.exports = new VideoService();
