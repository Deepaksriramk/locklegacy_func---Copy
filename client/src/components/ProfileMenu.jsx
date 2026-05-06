import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProfileMenu = () => {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();
    const { user, logout } = useContext(AuthContext);
    const role = user?.role || 'USER';
    const username = user?.username || 'COMMANDER';

    if (!user) return null;

    const handleLogoutClick = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="profile-menu-container" style={{ position: 'fixed', top: '2rem', right: '2rem', zIndex: 1000 }}>
            <div
                className="glass-panel"
                style={{
                    padding: '0.5rem 1rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    borderRadius: '2rem'
                }}
                onClick={() => setIsOpen(!isOpen)}
            >
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--neon-cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'black', fontWeight: 'bold' }}>
                    {role[0].toUpperCase()}
                </div>
                <span style={{ color: 'var(--text-main)', fontWeight: 600 }}>{username.toUpperCase()}</span>
            </div>

            {isOpen && (
                <div className="glass-panel animate-float" style={{ position: 'absolute', top: '100%', right: 0, marginTop: '0.5rem', width: '200px', padding: '0.5rem' }}>
                    <div style={{ padding: '0.75rem', borderBottom: '1px solid var(--glass-border)', marginBottom: '0.5rem' }}>
                        <small style={{ color: 'var(--text-muted)' }}>STATUS: ACTIVE</small>
                    </div>
                    <button onClick={() => navigate('/profile')} className="btn btn-secondary w-full" style={{ marginBottom: '0.5rem', border: 'none', textAlign: 'left' }}>VIEW PROFILE</button>
                    <button onClick={() => navigate('/dashboard')} className="btn btn-secondary w-full" style={{ marginBottom: '0.5rem', border: 'none', textAlign: 'left' }}>DASHBOARD</button>
                    <button onClick={() => navigate('/settings')} className="btn btn-secondary w-full" style={{ marginBottom: '0.5rem', border: 'none', textAlign: 'left' }}>SETTINGS</button>
                    <button onClick={handleLogoutClick} className="btn btn-primary w-full" style={{ background: 'rgba(239, 68, 68, 0.2)', borderColor: '#ef4444', color: '#ef4444' }}>TERMINATE SESSION</button>
                </div>
            )}
        </div>
    );
};

export default ProfileMenu;
