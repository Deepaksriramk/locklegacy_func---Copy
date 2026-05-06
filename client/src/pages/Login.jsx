import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const { login } = useContext(AuthContext);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
            navigate('/dashboard');
        } catch (error) {
            alert(error.response?.data?.message || 'Login failed');
        }
    };

    return (
        <div className="min-h-screen flex-center" style={{ padding: '1rem' }}>
            <div className="card animate-float">
                <h2 className="text-center mb-4">Login</h2>
                <form className="flex-col gap-4" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="ENTER EMAIL" />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="ENTER PASSWORD" />
                    </div>
                    <button type="submit" className="btn btn-primary w-full mt-4">LOGIN</button>
                    <div className="text-center mt-4">
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>New User? </span>
                        <a href="/register" style={{ fontSize: '0.8rem', marginLeft: '0.5rem' }}>Create ID</a>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;
