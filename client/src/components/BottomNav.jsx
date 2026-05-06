import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

import { useSettings } from '../context/SettingsContext';

const BottomNav = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { t } = useSettings();

    // Only show on protected routes
    const isProtected = ['/dashboard', '/vault', '/will', '/contacts', '/settings'].includes(location.pathname);
    if (!isProtected) return null;

    const navItems = [
        { label: 'HOME', path: '/dashboard', icon: '🏠' },
        { label: t('vault').toUpperCase(), path: '/vault', icon: '🔐' },
        { label: t('will').toUpperCase(), path: '/will', icon: '📜' },
        { label: t('contacts').toUpperCase().split(' ')[0], path: '/contacts', icon: '👥' },
        { label: t('settings').toUpperCase(), path: '/settings', icon: '⚙️' },
    ];

    return (
        <div className="bottom-nav glass-panel" style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            width: '100%',
            borderRadius: '1rem 1rem 0 0',
            justifyContent: 'space-around',
            padding: '1rem 0.5rem',
            paddingBottom: 'max(1rem, env(safe-area-inset-bottom))',
            zIndex: 9999,
            backdropFilter: 'blur(20px)',
            background: 'var(--charcoal-glass)'
        }}>
            {navItems.map(item => (
                <button
                    key={item.label}
                    onClick={() => navigate(item.path)}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: location.pathname === item.path ? 'var(--neon-cyan)' : 'var(--text-muted)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        fontSize: '0.7rem',
                        gap: '0.2rem'
                    }}
                >
                    <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
                    {item.label}
                </button>
            ))}
        </div>
    );
};

export default BottomNav;
