import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext';

const Settings = () => {
    const navigate = useNavigate();
    const { theme, setTheme, language, setLanguage, t } = useSettings();
    const [activeTab, setActiveTab] = useState('basic');
    const [notifications, setNotifications] = useState(true);
    const [sound, setSound] = useState(true);
    const [biometric, setBiometric] = useState(false);
    const [intrusionAlert, setIntrusionAlert] = useState(true);
    const [autoLock, setAutoLock] = useState('1m');
    const [legacyInactivity, setLegacyInactivity] = useState('30d');
    const [inactivityAlert, setInactivityAlert] = useState(true);

    // Change Password State
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    const handleLogoutAll = () => {
        // Placeholder for backend call
        alert("Logged out from all devices");
        handleLogout();
    };

    const handleChangePassword = (e) => {
        e.preventDefault();
        if (newPassword !== confirmPassword) {
            alert("Passwords do not match");
            return;
        }
        if (currentPassword === newPassword) {
            alert("New password cannot be the same as the current password");
            return;
        }
        // Placeholder for backend call
        alert("Password changed successfully");
        setShowPasswordModal(false);
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
    };

    return (
        <div className="container min-h-screen" style={{ paddingTop: '100px', paddingBottom: '100px' }}>
            <div className="glass-panel w-full" style={{ maxWidth: '800px', margin: '0 auto' }}>
                <h1 className="mb-8 text-center">{t('settings')}</h1>

                {/* Tabs */}
                <div className="flex-center gap-4 mb-8" style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
                    <button
                        className={`btn ${activeTab === 'basic' ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => setActiveTab('basic')}
                    >
                        {t('general')}
                    </button>
                    <button
                        className={`btn ${activeTab === 'security' ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => setActiveTab('security')}
                    >
                        {t('security')}
                    </button>
                </div>

                {activeTab === 'basic' && (
                    <div className="animate-float" style={{ animationDuration: '0.5s', animationIterationCount: 1 }}>

                        {/* Theme */}
                        <div className="glass-card mb-4" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                            <div>
                                <h2>{t('appTheme')}</h2>
                                <p>{t('selectTheme')}</p>
                            </div>
                            <select
                                value={theme}
                                onChange={(e) => setTheme(e.target.value)}
                                className="btn-secondary"
                                style={{ width: 'auto' }}
                            >
                                <option value="light">{t('mildLight')}</option>
                                <option value="dark">{t('darkCyber')}</option>
                                <option value="system">{t('systemDefault')}</option>
                            </select>
                        </div>

                        {/* Notifications */}
                        <div className="glass-card mb-4" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                            <div>
                                <h2>{t('notifications')}</h2>
                                <p>{t('receiveUpdates')}</p>
                            </div>
                            <label className="switch">
                                <input
                                    type="checkbox"
                                    checked={notifications}
                                    onChange={() => setNotifications(!notifications)}
                                    style={{ width: '20px', height: '20px' }}
                                />
                            </label>
                        </div>

                        {/* Language */}
                        <div className="glass-card mb-4" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                            <div>
                                <h2>{t('language')}</h2>
                                <p>{t('chooseLanguage')}</p>
                            </div>
                            <select
                                value={language}
                                onChange={(e) => setLanguage(e.target.value)}
                                className="btn-secondary"
                                style={{ width: 'auto' }}
                            >
                                <option value="en">English</option>
                                <option value="hi">हिन्दी (Hindi)</option>
                                <option value="ta">தமிழ் (Tamil)</option>
                            </select>
                        </div>

                        {/* Sound & Vibration */}
                        <div className="glass-card mb-4" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                            <div>
                                <h2>{t('soundVibration')}</h2>
                                <p>{t('enableSound')}</p>
                            </div>
                            <input
                                type="checkbox"
                                checked={sound}
                                onChange={() => setSound(!sound)}
                                style={{ width: '20px', height: '20px' }}
                            />
                        </div>

                        {/* About */}
                        <div className="glass-card mb-4">
                            <h2>{t('about')}</h2>
                            <p>Version 2.0.0 (Pro)</p>
                            <p style={{ marginTop: '0.5rem' }}>{t('developedBy')}</p>
                        </div>

                        {/* Help */}
                        <button className="btn btn-secondary w-full">{t('helpSupport')}</button>
                    </div>
                )}

                {activeTab === 'security' && (
                    <div className="animate-float" style={{ animationDuration: '0.5s', animationIterationCount: 1 }}>

                        {/* Master PIN / Change Password */}
                        <div className="glass-card mb-4">
                            <div className="flex-center" style={{ justifyContent: 'space-between', width: '100%' }}>
                                <div>
                                    <h2>{t('changePassword')}</h2>
                                    <p>{t('resetPin')}</p>
                                </div>
                                <button onClick={() => setShowPasswordModal(true)} className="btn btn-primary">{t('changePassword')}</button>
                            </div>
                        </div>

                        {/* App Lock / Biometric */}
                        <div className="glass-card mb-4" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                            <div>
                                <h2>{t('appLock')} / {t('biometricAuth')}</h2>
                                <p>{t('useBiometric')}</p>
                            </div>
                            <input
                                type="checkbox"
                                checked={biometric}
                                onChange={() => setBiometric(!biometric)}
                                style={{ width: '20px', height: '20px' }}
                            />
                        </div>

                        {/* Auto-lock */}
                        <div className="glass-card mb-4" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                            <div>
                                <h2>{t('autoLockTimer')}</h2>
                                <p>{t('lockAfter')}</p>
                            </div>
                            <select
                                value={autoLock}
                                onChange={(e) => setAutoLock(e.target.value)}
                                className="btn-secondary"
                                style={{ width: 'auto' }}
                            >
                                <option value="30s">30 {t('seconds')}</option>
                                <option value="1m">1 {t('minute')}</option>
                                <option value="5m">5 {t('minutes')}</option>
                            </select>
                        </div>

                        {/* Intrusion Alert */}
                        <div className="glass-card mb-4" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                            <div>
                                <h2 className="text-warning">{t('intrusionAlert')}</h2>
                                <p>{t('notifyFailed')}</p>
                            </div>
                            <input
                                type="checkbox"
                                checked={intrusionAlert}
                                onChange={() => setIntrusionAlert(!intrusionAlert)}
                                style={{ width: '20px', height: '20px' }}
                            />
                        </div>

                        {/* Legacy Inactivity Check-in */}
                        <div className="glass-card mb-4" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                            <div>
                                <h2>Legacy Check-in Period</h2>
                                <p>Time before verification starts</p>
                            </div>
                            <select
                                value={legacyInactivity}
                                onChange={(e) => setLegacyInactivity(e.target.value)}
                                className="btn-secondary"
                                style={{ width: 'auto' }}
                            >
                                <option value="7d">7 Days</option>
                                <option value="14d">14 Days</option>
                                <option value="30d">30 Days</option>
                                <option value="90d">90 Days</option>
                            </select>
                        </div>

                        {/* Inactivity Alert */}
                        <div className="glass-card mb-4" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                            <div>
                                <h2>Inactivity Alert</h2>
                                <p>Send me an alert before legacy activation</p>
                            </div>
                            <input
                                type="checkbox"
                                checked={inactivityAlert}
                                onChange={() => setInactivityAlert(!inactivityAlert)}
                                style={{ width: '20px', height: '20px' }}
                            />
                        </div>

                        {/* Backup & Restore */}
                        <div className="glass-card mb-4">
                            <h2>{t('dataManagement')}</h2>
                            <div className="flex-center gap-4" style={{ justifyContent: 'flex-start', marginTop: '1rem' }}>
                                <button className="btn btn-secondary">{t('backupData')}</button>
                                <button className="btn btn-secondary">{t('restoreData')}</button>
                            </div>
                        </div>

                        {/* Logout All */}
                        <div className="glass-card mb-4" style={{ borderColor: '#ef4444' }}>
                            <h2 className="text-danger">{t('dangerZone')}</h2>
                            <p className="mb-4">{t('securelySignOut')}</p>
                            <button onClick={handleLogoutAll} className="btn btn-primary w-full" style={{ background: '#ef4444', borderColor: '#ef4444' }}>
                                {t('logoutAll')}
                            </button>
                        </div>

                    </div>
                )}
            </div>

            {/* Change Password Modal */}
            {showPasswordModal && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000
                }}>
                    <div className="glass-panel" style={{ width: '90%', maxWidth: '400px', background: 'var(--bg-main)' }}>
                        <h2 className="mb-4">{t('changePassword')}</h2>
                        <form onSubmit={handleChangePassword}>
                            <div className="mb-4">
                                <label>{t('currentPassword')}</label>
                                <input
                                    type="password"
                                    value={currentPassword}
                                    onChange={(e) => setCurrentPassword(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="mb-4">
                                <label>{t('newPassword')}</label>
                                <input
                                    type="password"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="mb-4">
                                <label>{t('confirmPassword')}</label>
                                <input
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="flex-center gap-4">
                                <button type="button" onClick={() => setShowPasswordModal(false)} className="btn btn-secondary">{t('cancel')}</button>
                                <button type="submit" className="btn btn-primary">{t('saveChanges')}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Settings;
