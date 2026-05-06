const { User } = require('./src/models');
const sequelize = require('./src/config/database');

async function fixUser() {
    try {
        await sequelize.authenticate();
        console.log('Connected to DB for User sync.');
        await User.sync({ alter: true });
        console.log('User table updated with new columns.');
    } catch (e) {
        console.error('Error syncing User:', e);
    } finally {
        await sequelize.close();
    }
}

fixUser();
