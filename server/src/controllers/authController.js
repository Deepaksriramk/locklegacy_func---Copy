const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User, Role, TrustedContact } = require('../models');
const { v4: uuidv4 } = require('uuid');
const { sendVerificationEmail } = require('../utils/emailService');

exports.register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Check if user exists
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user (Default role: User)
        const userRole = await Role.findOne({ where: { name: 'User' } });

        if (!userRole) {
            return res.status(500).json({ message: 'System Error: Default role not found.' });
        }

        const verificationToken = uuidv4();

        const newUser = await User.create({
            username,
            email,
            password_hash: hashedPassword,
            roleId: userRole.id,
            verificationToken,
            isVerified: false
        });

        // Send Email
        await sendVerificationEmail(email, verificationToken);

        res.status(201).json({ message: 'User registered. Please verify your email.', userId: newUser.id });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.verifyEmail = async (req, res) => {
    try {
        const { token } = req.query;

        const user = await User.findOne({ where: { verificationToken: token } });
        if (!user) {
            return res.status(400).json({ message: 'Invalid token' });
        }

        user.isVerified = true;
        user.verificationToken = null;
        await user.save();

        res.status(200).json({ message: 'Email verified successfully!' });
    } catch (error) {
        console.error('Verification error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'Please provide email and password' });
        }

        // Check user
        const user = await User.findOne({ where: { email }, include: Role });
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Check password
        const isMatch = await bcrypt.compare(password, user.password_hash);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Generate Token
        const token = jwt.sign(
            {
                userId: user.id,
                username: user.username,
                role: user.Role.name,
                isVerified: user.isVerified
            },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.json({
            token,
            user: {
                id: user.id,
                username: user.username,
                role: user.Role.name,
                isVerified: user.isVerified
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getProfile = async (req, res) => {
    try {
        const user = await User.findByPk(req.user.userId, {
            attributes: ['id', 'username', 'email', 'mobile', 'profilePhoto', 'createdAt', 'isVerified'],
            include: [
                { model: Role, attributes: ['name'] },
                { model: TrustedContact, attributes: ['id'] } // Fetch IDs to count
            ]
        });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Return plain object with extra counts
        const userJson = user.toJSON();
        userJson.trustedContactsCount = user.TrustedContacts ? user.TrustedContacts.length : 0;
        // Beneficiaries are typically trusted contacts with specific access, or if we had a separate model.
        // For now, let's treat "Beneficiaries" as contacts with full access? 
        // Or simply placeholders if not strictly defined. Let's send 0 if not implemented.
        userJson.beneficiariesCount = 0; // Placeholder until beneficiary logic is strict

        res.json(userJson);
    } catch (error) {
        console.error('Get Profile error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.updateProfile = async (req, res) => {
    try {
        const { mobile, profilePhoto } = req.body;
        const user = await User.findByPk(req.user.userId);

        if (!user) return res.status(404).json({ message: 'User not found' });

        if (mobile !== undefined) user.mobile = mobile;
        if (profilePhoto !== undefined) user.profilePhoto = profilePhoto;

        await user.save();

        res.json({ message: 'Profile updated', user });
    } catch (error) {
        console.error('Update Profile error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
