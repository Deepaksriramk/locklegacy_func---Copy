const { TrustedContact } = require('./src/models');
const sequelize = require('./src/config/database');

async function fix() {
    try {
        await sequelize.authenticate();
        console.log('Connected.');
        await TrustedContact.sync({ alter: true });
        console.log('TrustedContact table updated.');
    } catch (e) {
        console.error('Error:', e);
    } finally {
        await sequelize.close();
    }
}

fix();
