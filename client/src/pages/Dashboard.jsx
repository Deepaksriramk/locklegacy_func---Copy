import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Dashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const [stats, setStats] = useState({ score: '0%', activeVaults: 0, status: 'CALCULATING' });

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/dashboard/stats', {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setStats(res.data);
        } catch (error) {
            console.error('Error fetching stats');
        }
    };

    return (
        <div className="container" style={{ padding: '2rem' }}>
            <div className="flex-center flex-col mb-8">
                <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>DASHBOARD</h1>
                <p style={{ letterSpacing: '2px', textTransform: 'uppercase', fontSize: '0.8rem', color: 'var(--neon-cyan)' }}>
                    WELCOME {user?.username}
                </p>

                {!user?.isVerified && (
                    <div className="badge-pending mt-4" style={{ padding: '0.5rem 1rem', display: 'inline-block' }}>
                        ⚠️ EMAIL NOT VERIFIED. CHECK YOUR INBOX.
                    </div>
                )}

                <div className="stats-container">
                    <div className="text-center">
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-main)' }}>{stats.score}</div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>SECURITY SCORE</div>
                    </div>
                    <div className="stats-divider" style={{ width: '1px', background: 'var(--glass-border)' }}></div>
                    <div className="text-center">
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--neon-cyan)' }}>{stats.activeVaults}</div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>ACTIVE VAULTS</div>
                    </div>
                    <div className="stats-divider" style={{ width: '1px', background: 'var(--glass-border)' }}></div>
                    <div className="text-center">
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--neon-violet)' }}>{stats.status}</div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>STATUS</div>
                    </div>
                </div>
            </div>

            <div className="grid-cols-3" style={{ marginTop: '3rem' }}>
                <Link to="/vault" className="glass-card">
                    <h2>
                        <span style={{ color: 'var(--neon-cyan)' }}>[ ]</span>
                        SECURE VAULT
                    </h2>
                    <p style={{ marginBottom: '1rem', flex: 1 }}>Access your encrypted data artifacts and secure storage units.</p>
                    <div style={{ fontSize: '0.8rem', color: 'var(--neon-cyan)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        ACCESS UNIT <span>&rarr;</span>
                    </div>
                </Link>

                <Link to="/will" className="glass-card">
                    <h2>
                        <span style={{ color: 'var(--neon-violet)' }}>{`{ }`}</span>
                        DIGITAL WILL
                    </h2>
                    <p style={{ marginBottom: '1rem', flex: 1 }}>Configure final execution protocols and legacy instructions.</p>
                    <div style={{ fontSize: '0.8rem', color: 'var(--neon-violet)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        CONFIGURE PROTOCOL <span>&rarr;</span>
                    </div>
                </Link>

                <Link to="/contacts" className="glass-card">
                    <h2>
                        <span style={{ color: 'var(--text-muted)' }}>@</span>
                        TRUSTED CONTACTS
                    </h2>
                    <p style={{ marginBottom: '1rem', flex: 1 }}>Manage trusted entities and permission levels.</p>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        MANAGE ENTITIES <span>&rarr;</span>
                    </div>
                </Link>
            </div>

            <div style={{ marginTop: '4rem', textAlign: 'center', borderTop: '1px solid var(--glass-border)', paddingTop: '2rem' }}>
                <button onClick={logout} className="btn btn-secondary" style={{ padding: '0.75rem 3rem' }}>
                    LOGOUT
                </button>
            </div>
        </div>
    );
};

export default Dashboard;
