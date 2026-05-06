const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const DigitalWill = sequelize.define('DigitalWill', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    content: {
        type: DataTypes.TEXT, // Encrypted content of the will
        allowNull: true,
    },
    lastMessage: {
        type: DataTypes.TEXT, // Encrypted final message
        allowNull: true,
    },
    isPublished: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
    },
    userId: {
        type: DataTypes.INTEGER,
        references: {
            model: User,
            key: 'id',
        },
    },
}, {
    timestamps: true,
});

module.exports = DigitalWill;
