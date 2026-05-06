const sequelize = require('./src/config/database');

async function manualMigrate() {
    try {
        await sequelize.authenticate();
        console.log('Connected.');

        const queryInterface = sequelize.getQueryInterface();

        try {
            await queryInterface.addColumn('Users', 'mobile', {
                type: sequelize.Sequelize.STRING,
                allowNull: true
            });
            console.log('Added mobile column.');
        } catch (e) {
            console.log('Mobile column might already exist:', e.message);
        }

        try {
            await queryInterface.addColumn('Users', 'profilePhoto', {
                type: sequelize.Sequelize.STRING,
                allowNull: true
            });
            console.log('Added profilePhoto column.');
        } catch (e) {
            console.log('profilePhoto column might already exist:', e.message);
        }

    } catch (e) {
        console.error('Migration error:', e);
    } finally {
        await sequelize.close();
    }
}

manualMigrate();
