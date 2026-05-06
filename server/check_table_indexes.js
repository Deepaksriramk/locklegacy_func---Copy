const sequelize = require('./src/config/database');

const tableName = process.argv[2] || 'Users';

async function checkIndexes() {
    try {
        await sequelize.authenticate();
        console.log(`Connected to database. Checking table: ${tableName}`);

        const [results] = await sequelize.query(`SHOW INDEX FROM ${tableName}`);
        console.log(`Found ${results.length} indexes on ${tableName} table.`);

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
