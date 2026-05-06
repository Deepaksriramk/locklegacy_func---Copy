import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const VerifyContact = () => {
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token');
    const navigate = useNavigate();
    const [status, setStatus] = useState('Verifying Contact Request...');

    useEffect(() => {
        if (!token) {
            setStatus('Invalid Link');
            return;
        }
        verify();
    }, [token]);

    const verify = async () => {
        try {
            await axios.put('http://localhost:5000/api/contacts/verify-contact', { token });
            setStatus('Request Verified! You are now a Trusted Contact.');
            // Ideally redirect or show a "Sign Up to Manage" options
        } catch (error) {
            setStatus('Verification Failed. Token may be expired or invalid.');
        }
    };

    return (
        <div className="min-h-screen flex-center bg-transparent">
            <div className="card text-center" style={{ maxWidth: '400px' }}>
                <h2 className="text-violet-500 mb-4">CONTACT VERIFICATION</h2>
                <p className="mb-4">{status}</p>
                {status.includes('Verified') && (
                    <button onClick={() => navigate('/login')} className="btn btn-primary mt-4">
                        ACCESS LEGACYLOCK
                    </button>
                )}
            </div>
        </div>
    );
};

export default VerifyContact;
