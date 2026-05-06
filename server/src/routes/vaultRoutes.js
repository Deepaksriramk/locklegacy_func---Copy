const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const vaultController = require('../controllers/vaultController');
const { authenticateToken } = require('../middleware/authMiddleware');

// Configure Multer (Temp storage)
const upload = multer({ dest: path.join(__dirname, '../../temp_uploads') });

// Create temp dir if not exists
const fs = require('fs');
const TEMP_DIR = path.join(__dirname, '../../temp_uploads');
if (!fs.existsSync(TEMP_DIR)) {
    fs.mkdirSync(TEMP_DIR);
}

router.post('/upload', authenticateToken, upload.single('file'), vaultController.uploadFile);
router.get('/', authenticateToken, vaultController.getFiles);
router.get('/download/:id', authenticateToken, vaultController.downloadFile);

module.exports = router;
