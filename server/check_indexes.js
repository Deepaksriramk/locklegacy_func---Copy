const sequelize = require('./src/config/database');

async function checkIndexes() {
    try {
        await sequelize.authenticate();
        console.log('Connected to database.');

        const [results] = await sequelize.query("SHOW INDEX FROM Roles");
        console.log(`Found ${results.length} indexes on Roles table.`);

        results.forEach(index => {
            console.log(`- ${index.Key_name} (${index.Column_name})`);
        });

    } catch (error) {
        console.error('Error checking indexes:', error);
    } finally {
        await sequelize.close();
    }
}

checkIndexes();
