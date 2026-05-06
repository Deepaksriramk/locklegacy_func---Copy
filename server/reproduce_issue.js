const API_URL = 'http://localhost:5000/api';

async function reproduce() {
    try {
        const email = `test_${Date.now()}@example.com`;
        const password = 'password123';

        console.log('Registering user:', email);
        await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password, fullName: 'Test User', username: 'testuser_' + Date.now() })
        }).catch(() => { }); // Ignore if exists or fails, login might work

        console.log('Logging in...');
        const loginRes = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        if (!loginRes.ok) throw new Error(`Login failed: ${loginRes.status}`);
        const loginData = await loginRes.json();
        const token = loginData.token;
        console.log('Got token');

        console.log('Adding contact...');
        const contactRes = await fetch(`${API_URL}/contacts`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                contactEmail: 'contact@example.com',
                relationship: 'Friend',
                accessLevel: 'notify_only'
            })
        });

        if (!contactRes.ok) {
            const errText = await contactRes.text();
            console.error('Error adding contact:', contactRes.status, errText);
        } else {
            console.log('Contact added successfully!');
        }

    } catch (error) {
        console.error('Script error:', error);
    }
}

reproduce();
