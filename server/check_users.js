const sequelize = require('./src/config/database');
const { User, Role } = require('./src/models');

async function checkUsers() {
    try {
        await sequelize.authenticate();
        console.log('Connected to database.');

        // Check roles first
        const roles = await Role.findAll();
        console.log('\n=== ROLES ===');
        roles.forEach(role => {
            console.log(`ID: ${role.id}, Name: ${role.name}`);
        });

        // Check users
        const users = await User.findAll({
            include: Role,
            attributes: ['id', 'username', 'email', 'password_hash', 'isVerified', 'roleId']
        });

        console.log(`\n=== USERS (${users.length} total) ===`);
        users.forEach(user => {
            console.log(`ID: ${user.id}`);
            console.log(`  Username: ${user.username}`);
            console.log(`  Email: ${user.email}`);
            console.log(`  Password Hash: ${user.password_hash ? user.password_hash.substring(0, 20) + '...' : 'NULL'}`);
            console.log(`  Verified: ${user.isVerified}`);
            console.log(`  Role: ${user.Role ? user.Role.name : 'None'}`);
            console.log('');
        });

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await sequelize.close();
    }
}

checkUsers();
