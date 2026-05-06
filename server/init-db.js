const mysql = require('mysql2/promise');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function initDB() {
    console.log(`Attempting to connect to MySQL as user '${process.env.DB_USER}'...`);
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
        });

        console.log('Authentication successful.');

        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\`;`);
        console.log(`Database '${process.env.DB_NAME}' created or already exists.`);

        await connection.end();
        process.exit(0);
    } catch (error) {
        console.error('------------------------------------------------');
        console.error('DATABASE INITIALIZATION FAILED');
        console.error('------------------------------------------------');

        if (error.code === 'ER_ACCESS_DENIED_ERROR') {
            console.error(`Error: Access Denied for user '${process.env.DB_USER}'.`);
            console.error('Please verify your DB_USER and DB_PASSWORD in server/.env');
            console.error('Ensure this user exists in your MySQL server.');
        } else if (error.code === 'ECONNREFUSED') {
            console.error('Error: Connection Refused.');
            console.error(`Is your MySQL server running on ${process.env.DB_HOST}?`);
            console.error('Check if the service is active.');
        } else {
            console.error('An unexpected error occurred:', error.message);
            console.error('Error Code:', error.code);
        }
        process.exit(1);
    }
}

initDB();
