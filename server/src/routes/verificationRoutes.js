const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const verificationController = require('../controllers/verificationController');
const { authenticateToken, authorizeRole } = require('../middleware/authMiddleware');

// Multer for verification docs
const upload = multer({ dest: path.join(__dirname, '../../verification_docs') });
const fs = require('fs');
const DOCS_DIR = path.join(__dirname, '../../verification_docs');
if (!fs.existsSync(DOCS_DIR)) {
    fs.mkdirSync(DOCS_DIR);
}

// User/Contact submit
router.post('/submit', authenticateToken, upload.single('document'), verificationController.submitVerification);

// Admin Routes
router.get('/requests', authenticateToken, authorizeRole('Admin'), verificationController.getAllRequests);
router.put('/review/:id', authenticateToken, authorizeRole('Admin'), verificationController.reviewRequest);

module.exports = router;
