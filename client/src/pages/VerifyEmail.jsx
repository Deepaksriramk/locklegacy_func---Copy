import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const VerifyEmail = () => {
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token');
    const navigate = useNavigate();
    const [status, setStatus] = useState('Verifying...');

    useEffect(() => {
        if (!token) {
            setStatus('Invalid Link');
            return;
        }
        verify();
    }, [token]);

    const verify = async () => {
        try {
            await axios.get(`http://localhost:5000/api/auth/verify-email?token=${token}`);
            setStatus('Email Verified Successfully! Redirecting to login...');
            setTimeout(() => {
                navigate('/login');
            }, 3000);
        } catch (error) {
            setStatus('Verification Failed. Token may be expired or invalid.');
        }
    };

    return (
        <div className="min-h-screen flex-center bg-transparent">
            <div className="card text-center" style={{ maxWidth: '400px' }}>
                <h2 className="text-cyan mb-4">IDENTITY VERIFICATION</h2>
                <p className="mb-8">{status}</p>
                {status.includes('Failed') && (
                    <button onClick={() => navigate('/login')} className="btn btn-secondary">
                        RETURN TO LOGIN
                    </button>
                )}
            </div>
        </div>
    );
};

export default VerifyEmail;
