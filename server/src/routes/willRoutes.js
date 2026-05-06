const express = require('express');
const router = express.Router();
const willController = require('../controllers/willController');
const { authenticateToken } = require('../middleware/authMiddleware');

router.get('/', authenticateToken, willController.getWill);
router.put('/', authenticateToken, willController.updateWill);

module.exports = router;
