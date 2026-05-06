const crypto = require('crypto');
const algorithm = 'aes-256-cbc';
const key = crypto.createHash('sha256').update(process.env.JWT_SECRET || 'secret').digest('base64').substr(0, 32);

exports.encryptBuffer = (buffer) => {
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv(algorithm, key, iv);
    const result = Buffer.concat([cipher.update(buffer), cipher.final()]);
    return {
        iv: iv.toString('hex'),
        content: result,
    };
};

exports.decryptBuffer = (encryptedBuffer, iv) => {
    const decipher = crypto.createDecipheriv(algorithm, key, Buffer.from(iv, 'hex'));
    const result = Buffer.concat([decipher.update(encryptedBuffer), decipher.final()]);
    return result;
};
