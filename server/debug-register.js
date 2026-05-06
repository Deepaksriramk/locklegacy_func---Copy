const axios = require('axios');

async function testRegister() {
    try {
        console.log('Testing Registration...');
        const res = await axios.post('http://localhost:5000/api/auth/register', {
            username: 'testuser_' + Date.now(),
            email: 'test_' + Date.now() + '@example.com',
            password: 'password123'
        });
        console.log('Success:', res.data);
    } catch (error) {
        if (error.response) {
            console.error('Error Status:', error.response.status);
            console.error('Error Data:', error.response.data);
        } else {
            console.error('Error:', error.message);
        }
    }
}

testRegister();
