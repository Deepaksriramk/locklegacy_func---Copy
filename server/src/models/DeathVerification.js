const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const DeathVerification = sequelize.define('DeathVerification', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    documentPath: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    status: {
        type: DataTypes.ENUM('pending', 'verified', 'rejected'),
        defaultValue: 'pending',
    },
    adminComments: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    userId: { // The user being verified as deceased
        type: DataTypes.INTEGER,
        references: {
            model: User,
            key: 'id',
        },
    },
    submittedBy: { // Email or ID of the person submitting (could be Trusted Contact)
        type: DataTypes.STRING,
        allowNull: false,
    }
}, {
    timestamps: true,
});

module.exports = DeathVerification;
