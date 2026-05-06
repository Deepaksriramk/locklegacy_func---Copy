const User = require('./User');
console.log('Loading models/index.js with associations...');
const Role = require('./Role');
const File = require('./File');
const DigitalWill = require('./DigitalWill');
const TrustedContact = require('./TrustedContact');
const DeathVerification = require('./DeathVerification');
const AuditLog = require('./AuditLog');

// Associations
User.belongsTo(Role, { foreignKey: 'roleId' });
Role.hasMany(User, { foreignKey: 'roleId' });

User.hasMany(File, { foreignKey: 'userId' });
File.belongsTo(User, { foreignKey: 'userId' });

User.hasOne(DigitalWill, { foreignKey: 'userId' });
DigitalWill.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(TrustedContact, { foreignKey: 'userId' });
TrustedContact.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(DeathVerification, { foreignKey: 'userId' });
DeathVerification.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(AuditLog, { foreignKey: 'userId' });
AuditLog.belongsTo(User, { foreignKey: 'userId' });

module.exports = {
    User,
    Role,
    File,
    DigitalWill,
    TrustedContact,
    DeathVerification,
    AuditLog
};
