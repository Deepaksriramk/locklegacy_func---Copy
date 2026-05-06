const { TrustedContact, User, AuditLog } = require('../models');
const { v4: uuidv4 } = require('uuid');
const { logAction } = require('../utils/logger');

exports.getContacts = async (req, res) => {
    try {
        const contacts = await TrustedContact.findAll({ where: { userId: req.user.userId } });
        res.json(contacts);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.addContact = async (req, res) => {
    try {
        const { contactEmail, relationship, accessLevel } = req.body;
        const token = uuidv4();

        const newContact = await TrustedContact.create({
            userId: req.user.userId,
            contactEmail,
            relationship,
            accessLevel,
            verificationToken: token,
            status: 'pending'
        });

        const user = await User.findByPk(req.user.userId);
        const inviterName = user ? user.username : 'A User';

        // Send Real Email
        const { sendContactInvite } = require('../utils/emailService');
        await sendContactInvite(contactEmail, token, inviterName);

        await logAction(req.user.userId, 'ADD_CONTACT', `Added contact: ${contactEmail}`, req);

        res.status(201).json(newContact);
    } catch (error) {
        console.error('Error adding contact:', error);
        res.status(500).json({ message: 'Server error: ' + error.message });
    }
};

exports.verifyContact = async (req, res) => {
    try {
        const { token } = req.body;
        const contact = await TrustedContact.findOne({ where: { verificationToken: token } });

        if (!contact) return res.status(404).json({ message: 'Invalid token' });

        contact.status = 'accepted';
        contact.verificationToken = null; // Clear token after use
        await contact.save();

        // Since Verification is public, we might not have req.user. Log with system user or contact ID if needed.
        // For now, we trust the token. We can try to find the user associated with the contact.
        await logAction(contact.userId, 'VERIFY_CONTACT', `Contact verified: ${contact.contactEmail}`, req);

        res.json({ message: 'Contact verified successfully', contact });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getIncomingRequests = async (req, res) => {
    try {
        // Find requests where contactEmail matches the current user's email (if stored in User model, we'd query User first)
        // Assuming current user's email is available in req.user (JWT payload) if we put it there.
        // If not, we fetch user first.
        const user = await User.findByPk(req.user.userId);

        const requests = await TrustedContact.findAll({
            where: { contactEmail: user.email, status: 'pending' }
        });
        res.json(requests);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.respondToRequest = async (req, res) => {
    try {
        const { status } = req.body; // 'accepted' or 'rejected'
        const contact = await TrustedContact.findByPk(req.params.id);

        if (!contact) return res.status(404).json({ message: 'Request not found' });

        // Security check: ensure the request is intended for this user
        const user = await User.findByPk(req.user.userId);
        if (contact.contactEmail !== user.email) {
            return res.status(403).json({ message: 'Unauthorized' });
        }

        contact.status = status;
        if (status === 'accepted') contact.verificationToken = null;
        await contact.save();

        await logAction(user.id, 'RESPOND_REQUEST', `Responded ${status} to request from ${contact.User ? contact.User.email : 'unknown'}`, req);

        res.json(contact);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.deleteContact = async (req, res) => {
    try {
        const contact = await TrustedContact.findOne({ where: { id: req.params.id, userId: req.user.userId } });
        if (contact) {
            await contact.destroy();
            await logAction(req.user.userId, 'DELETE_CONTACT', `Removed contact: ${contact.contactEmail}`, req);
        }
        res.json({ message: 'Contact removed' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
