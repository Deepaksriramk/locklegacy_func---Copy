const bcrypt = require('bcrypt');

const API_URL = 'http://localhost:5000/api';

async function testLogin() {
    try {
        // Test 1: Try logging in with a known user
        console.log('=== TEST 1: Login with existing user ===');
        const loginRes = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'sriram934596@gmail.com',
                password: 'password123' // Try common password
            })
        });

        const loginData = await loginRes.json();
        console.log('Status:', loginRes.status);
        console.log('Response:', loginData);

        if (loginRes.ok) {
            console.log('✅ Login successful!');
        } else {
            console.log('❌ Login failed:', loginData.message);
        }

        // Test 2: Register a new user and try logging in
        console.log('\n=== TEST 2: Register new user and login ===');
        const testEmail = `test_${Date.now()}@example.com`;
        const testPassword = 'TestPassword123!';

        const registerRes = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: `testuser_${Date.now()}`,
                email: testEmail,
                password: testPassword
            })
        });

        const registerData = await registerRes.json();
        console.log('Register Status:', registerRes.status);
        console.log('Register Response:', registerData);

        if (registerRes.ok) {
            // Try logging in immediately
            console.log('\nAttempting login with new credentials...');
            const newLoginRes = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: testEmail,
                    password: testPassword
                })
            });

            const newLoginData = await newLoginRes.json();
            console.log('Login Status:', newLoginRes.status);
            console.log('Login Response:', newLoginData);

            if (newLoginRes.ok) {
                console.log('✅ New user login successful!');
            } else {
                console.log('❌ New user login failed:', newLoginData.message);
            }
        }

    } catch (error) {
        console.error('Test error:', error);
    }
}

testLogin();
