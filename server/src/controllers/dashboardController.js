const { User, TrustedContact, File } = require('../models');

exports.getStats = async (req, res) => {
    try {
        const userId = req.user.userId;

        // Fetch Data
        const user = await User.findByPk(userId);
        const contactCount = await TrustedContact.count({ where: { userId } });
        const vaultCount = await File.count({ where: { userId } });

        // Calculate Score
        let score = 10; // Base score
        if (user.isVerified) score += 30;
        if (vaultCount > 0) score += 30;
        if (contactCount > 0) score += 30;

        // Determine Status
        const status = score > 50 ? 'ACTIVE' : 'AT RISK';

        res.json({
            score: `${score}%`,
            activeVaults: vaultCount,
            status: status
        });
    } catch (error) {
        console.error('Stats error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
