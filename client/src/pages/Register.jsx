import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({ username: '', email: '', password: '' });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/auth/register', formData);
            alert('Registration successful! Please login.');
            navigate('/login');
        } catch (error) {
            alert(error.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="min-h-screen flex-center" style={{ padding: '1rem' }}>
            <div className="card animate-float">
                <h2 className="text-center mb-4">Register</h2>
                <form className="flex-col gap-4" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Username</label>
                        <input type="text" name="username" value={formData.username} onChange={handleChange} required placeholder="CHOOSE USERNAME" />
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="ENTER EMAIL" />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" name="password" value={formData.password} onChange={handleChange} required placeholder="CREATE PASSWORD" />
                    </div>
                    <button type="submit" className="btn btn-primary w-full mt-4">Register</button>

                    <div className="text-center mt-4">
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Already have an account? </span>
                        <a href="/login" style={{ fontSize: '0.8rem', marginLeft: '0.5rem' }}>Login</a>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;
