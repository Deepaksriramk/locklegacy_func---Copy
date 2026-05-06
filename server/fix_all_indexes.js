const sequelize = require('./src/config/database');

async function fixAllIndexes() {
    try {
        await sequelize.authenticate();
        console.log('Connected to database.');

        // Get all tables
        const [tables] = await sequelize.query("SHOW TABLES");
        const tableNames = tables.map(t => Object.values(t)[0]);

        console.log(`Found ${tableNames.length} tables to check.`);

        for (const tableName of tableNames) {
            console.log(`\n--- Checking ${tableName} ---`);

            const [indexes] = await sequelize.query(`SHOW INDEX FROM ${tableName}`);
            console.log(`Found ${indexes.length} indexes.`);

            // Group indexes by column to identify duplicates
            const indexMap = new Map();
            indexes.forEach(idx => {
                const key = `${idx.Column_name}_${idx.Non_unique}`;
                if (!indexMap.has(key)) {
                    indexMap.set(key, []);
                }
                indexMap.get(key).push(idx.Key_name);
            });

            // Drop duplicate indexes (keep the first one)
            for (const [key, indexNames] of indexMap.entries()) {
                if (indexNames.length > 1) {
                    // Keep PRIMARY and the first named index
                    const toDrop = indexNames.filter(name => name !== 'PRIMARY').slice(1);

                    for (const indexName of toDrop) {
                        try {
                            console.log(`  Dropping duplicate index: ${indexName}`);
                            await sequelize.query(`DROP INDEX \`${indexName}\` ON \`${tableName}\``);
                        } catch (err) {
                            console.error(`  Failed to drop ${indexName}:`, err.message);
                        }
                    }
                }
            }
        }

        console.log('\n✅ Finished cleaning all tables.');

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await sequelize.close();
    }
}

fixAllIndexes();
