const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const sequelize = require('./src/config/database');

async function checkConnection() {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');
        process.exit(0);
    } catch (error) {
        console.error('Unable to connect to the database:', error.message);
        if (error.original && error.original.code === 'ER_BAD_DB_ERROR') {
            console.log('Database does not exist. Please create it.');
        }
        process.exit(1);
    }
}

checkConnection();
