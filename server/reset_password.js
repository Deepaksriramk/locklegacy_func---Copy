const bcrypt = require('bcrypt');
const { User, Role } = require('./src/models');
const sequelize = require('./src/config/database');

async function resetPassword() {
    try {
        const email = process.argv[2];
        const newPassword = process.argv[3];

        if (!email || !newPassword) {
            console.log('Usage: node reset_password.js <email> <new_password>');
            console.log('Example: node reset_password.js user@example.com MyNewPassword123');
            process.exit(1);
        }

        await sequelize.authenticate();
        console.log('Connected to database.');

        const user = await User.findOne({ where: { email } });

        if (!user) {
            console.log(`❌ User with email "${email}" not found.`);
            process.exit(1);
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password_hash = hashedPassword;
        await user.save();

        console.log(`✅ Password reset successful for user: ${user.username} (${email})`);
        console.log(`New password: ${newPassword}`);

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await sequelize.close();
    }
}

resetPassword();
