const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const { Role } = require('./src/models');

async function checkRoles() {
    try {
        const roles = await Role.findAll();
        console.log('Roles found:', roles.map(r => r.name));

        if (roles.length === 0) {
            console.log('No roles found. Seeding...');
            await Role.bulkCreate([
                { name: 'User' },
                { name: 'Trusted Contact' },
                { name: 'Admin' }
            ]);
            console.log('Roles seeded.');
        }
    } catch (error) {
        console.error('Error checking roles:', error);
    }
}

checkRoles();
