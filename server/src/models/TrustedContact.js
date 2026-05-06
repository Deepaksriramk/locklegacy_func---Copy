const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const TrustedContact = sequelize.define('TrustedContact', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    contactEmail: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    relationship: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    accessLevel: {
        type: DataTypes.ENUM('full', 'partial', 'notify_only'),
        defaultValue: 'notify_only',
    },
    status: {
        type: DataTypes.ENUM('pending', 'accepted', 'rejected'),
        defaultValue: 'pending',
    },
    verificationToken: {
        type: DataTypes.STRING,
        allowNull: true,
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

module.exports = TrustedContact;
