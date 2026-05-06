const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const { authenticateToken } = require('../middleware/authMiddleware');

router.get('/', authenticateToken, contactController.getContacts);
router.post('/', authenticateToken, contactController.addContact);
router.put('/verify-contact', contactController.verifyContact);
router.get('/requests', authenticateToken, contactController.getIncomingRequests);
router.put('/requests/:id', authenticateToken, contactController.respondToRequest);
router.delete('/:id', authenticateToken, contactController.deleteContact);

module.exports = router;
