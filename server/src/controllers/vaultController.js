const fs = require('fs');
const path = require('path');
const { File } = require('../models');
const { encryptBuffer, decryptBuffer } = require('../utils/encryption');

// Ensure upload directory exists
const UPLOAD_DIR = path.join(__dirname, '../../uploads');
if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR);
}

exports.uploadFile = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        // Read and Encrypt file
        const fileBuffer = fs.readFileSync(req.file.path);
        const { iv, content } = encryptBuffer(fileBuffer);

        // Save encrypted file (overwrite temp file or new path)
        // For security, we save the encrypted content to a new file and delete the original
        const encryptedFilename = `${req.file.filename}.enc`;
        const encryptedPath = path.join(UPLOAD_DIR, encryptedFilename);
        fs.writeFileSync(encryptedPath, content);

        // Delete original temp file
        fs.unlinkSync(req.file.path);

        // Create DB Entry
        const newFile = await File.create({
            filename: req.file.originalname,
            originalName: req.file.originalname,
            mimeType: req.file.mimetype,
            path: encryptedFilename, // Store relative filename of encrypted file
            size: req.file.size,
            iv: iv,
            userId: req.user.userId
        });

        res.status(201).json({ message: 'File uploaded and encrypted successfully', file: newFile });
    } catch (error) {
        console.error('Upload Error:', error);
        res.status(500).json({ message: 'File upload failed' });
    }
};

exports.getFiles = async (req, res) => {
    try {
        const files = await File.findAll({ where: { userId: req.user.userId } });
        res.json(files);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching files' });
    }
};

exports.downloadFile = async (req, res) => {
    try {
        const file = await File.findOne({ where: { id: req.params.id, userId: req.user.userId } });
        if (!file) {
            return res.status(404).json({ message: 'File not found' });
        }

        const filePath = path.join(UPLOAD_DIR, file.path);
        if (!fs.existsSync(filePath)) {
            return res.status(404).json({ message: 'Physical file missing' });
        }

        const encryptedBuffer = fs.readFileSync(filePath);
        const decryptedBuffer = decryptBuffer(encryptedBuffer, file.iv);

        res.setHeader('Content-Type', file.mimeType);
        res.setHeader('Content-Disposition', `attachment; filename="${file.originalName}"`);
        res.send(decryptedBuffer);
    } catch (error) {
        console.error('Download Error:', error);
        res.status(500).json({ message: 'Error downloading file' });
    }
};
