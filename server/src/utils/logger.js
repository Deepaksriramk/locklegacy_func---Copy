const { AuditLog } = require('../models');

exports.logAction = async (userId, action, details, req = null) => {
    try {
        const ipAddress = req ? (req.headers['x-forwarded-for'] || req.socket.remoteAddress) : null;

        await AuditLog.create({
            userId,
            action,
            details: typeof details === 'object' ? JSON.stringify(details) : details,
            ipAddress
        });

        console.log(`[AUDIT] User ${userId} performed ${action}`);
    } catch (error) {
        console.error('Error creating audit log:', error);
    }
};
