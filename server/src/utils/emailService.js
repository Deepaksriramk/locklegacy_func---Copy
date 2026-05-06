const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const sendEmail = async (to, subject, html) => {
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: to,
        subject: subject,
        html: html
    };

    try {
        if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
            console.warn('EMAIL_USER or EMAIL_PASS not set. Simulation mode: Email would be sent to', to);
            // console.log('HTML:', html);
            return;
        }
        await transporter.sendMail(mailOptions);
        console.log('Email sent to:', to);
    } catch (error) {
        console.error('Error sending email:', error);
    }
};

exports.sendVerificationEmail = async (to, token) => {
    const verificationUrl = `http://localhost:5173/verify-email?token=${token}`;
    const html = `
        <div style="font-family: Arial, sans-serif; background-color: #020203; color: #f9fafb; padding: 20px;">
            <h2 style="color: #00f0ff;">Verify Your Account</h2>
            <p>Access request initiated for LegacyLock Pro vault.</p>
            <p>Please authorize this identity by clicking the link below:</p>
            <a href="${verificationUrl}" style="display: inline-block; padding: 10px 20px; color: #000; background-color: #00f0ff; text-decoration: none; border-radius: 5px; font-weight: bold;">VERIFY IDENTITY</a>
            <p style="color: #9ca3af; font-size: 12px; margin-top: 20px;">If this wasn't you, disregard this transmission.</p>
        </div>
    `;
    await sendEmail(to, 'LegacyLock Pro - Verify Your Identity', html);
};

exports.sendContactInvite = async (to, token, inviterName) => {
    const verificationUrl = `http://localhost:5173/verify-contact?token=${token}`; // Assuming you build this page or route
    const html = `
        <div style="font-family: Arial, sans-serif; background-color: #020203; color: #f9fafb; padding: 20px;">
            <h2 style="color: #bc13fe;">You Have Been Chosen</h2>
            <p><strong>${inviterName}</strong> has designated you as a Trusted Contact in their LegacyLock Pro vault.</p>
            <p>To accept this responsibility, please confirm your secure link:</p>
             <a href="${verificationUrl}" style="display: inline-block; padding: 10px 20px; color: #fff; background-color: #bc13fe; text-decoration: none; border-radius: 5px; font-weight: bold;">ACCEPT RESPONSIBILITY</a>
            <p style="color: #9ca3af; font-size: 12px; margin-top: 20px;">Secure Transmission.</p>
        </div>
    `;
    await sendEmail(to, 'LegacyLock Pro - Trusted Contact Invitation', html);
};

