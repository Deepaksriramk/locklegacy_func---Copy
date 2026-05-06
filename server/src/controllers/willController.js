const { DigitalWill } = require('../models');

exports.getWill = async (req, res) => {
    try {
        let will = await DigitalWill.findOne({ where: { userId: req.user.userId } });
        if (!will) {
            // Create empty will if none exists
            will = await DigitalWill.create({ userId: req.user.userId, content: '', lastMessage: '' });
        }
        res.json(will);
    } catch (error) {
        console.error('Get Will Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.updateWill = async (req, res) => {
    try {
        const { content, lastMessage } = req.body;
        let will = await DigitalWill.findOne({ where: { userId: req.user.userId } });

        if (!will) {
            will = await DigitalWill.create({ userId: req.user.userId, content, lastMessage });
        } else {
            will.content = content;
            will.lastMessage = lastMessage;
            await will.save();
        }
        res.json({ message: 'Digital Will updated successfully', will });
    } catch (error) {
        console.error('Update Will Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
