const sequelize = require('./src/config/database');

async function fixIndexes() {
    try {
        await sequelize.authenticate();
        console.log('Connected to database.');

        const [results] = await sequelize.query("SHOW INDEX FROM Roles");
        console.log(`Found ${results.length} indexes on Roles table.`);

        const indexesToDrop = results
            .filter(index => index.Key_name !== 'PRIMARY' && index.Key_name !== 'name')
            .map(index => index.Key_name);

        console.log(`Found ${indexesToDrop.length} duplicate indexes to drop.`);

        const uniqueIndexes = [...new Set(indexesToDrop)]; // Deduplicate names

        for (const indexName of uniqueIndexes) {
            try {
                console.log(`Dropping index: ${indexName}`);
                await sequelize.query(`DROP INDEX ${indexName} ON Roles`);
            } catch (err) {
                console.error(`Failed to drop index ${indexName}:`, err.message);
            }
        }

        console.log('Finished dropping indexes.');

    } catch (error) {
        console.error('Error fixing indexes:', error);
    } finally {
        await sequelize.close();
    }
}

fixIndexes();
