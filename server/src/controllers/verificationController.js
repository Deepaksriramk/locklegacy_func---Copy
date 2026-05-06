const { DeathVerification, User, TrustedContact } = require('../models');

// Upload verification document
exports.submitVerification = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'Document required' });
        }

        const { targetUserId } = req.body; // ID of the user believed to be deceased

        const verification = await DeathVerification.create({
            userId: targetUserId,
            submittedBy: req.user.username, // Assuming username is in token
            documentPath: req.file.path,
            status: 'pending'
        });

        res.status(201).json({ message: 'Verification request submitted', verification });
    } catch (error) {
        console.error('Verification Submit Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Admin: Get all requests
exports.getAllRequests = async (req, res) => {
    try {
        const requests = await DeathVerification.findAll({
            include: [{ model: User, attributes: ['username', 'email'] }]
        });
        res.json(requests);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// Admin: Approve/Reject
exports.reviewRequest = async (req, res) => {
    try {
        const { status, adminComments } = req.body;
        const { id } = req.params;

        const request = await DeathVerification.findByPk(id);
        if (!request) return res.status(404).json({ message: 'Request not found' });

        request.status = status;
        request.adminComments = adminComments;
        await request.save();

        if (status === 'verified') {
            // Logic to release data to Trusted Contacts would trigger here
            // For now, we update the user status
            // const user = await User.findByPk(request.userId);
            // user.status = 'deceased';
            // await user.save();
        }

        res.json({ message: `Request ${status}`, request });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
