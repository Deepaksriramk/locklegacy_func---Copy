import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useSettings } from '../context/SettingsContext';
import { format } from 'date-fns';

const Profile = () => {
    const { t } = useSettings();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [mobile, setMobile] = useState('');
    const [photoUrl, setPhotoUrl] = useState('');

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/auth/me', {
                    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
                });
                setProfile(res.data);
                setMobile(res.data.mobile || '');
                setPhotoUrl(res.data.profilePhoto || '');
            } catch (error) {
                console.error("Failed to fetch profile", error);
            }
            setLoading(false);
        };
        fetchProfile();
    }, []);

    const handleSave = async () => {
        try {
            await axios.put('http://localhost:5000/api/auth/me', { mobile, profilePhoto: photoUrl }, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setIsEditing(false);
            setProfile({ ...profile, mobile, profilePhoto: photoUrl });
            alert("Profile Updated Successfully");
        } catch (error) {
            console.error("Update failed", error);
            alert("Failed to update profile");
        }
    };

    const handlePhotoUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPhotoUrl(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    if (loading) return <div className="flex-center min-h-screen">Loading Profile...</div>;
    if (!profile) return <div className="flex-center min-h-screen">Profile not found.</div>;

    return (
        <div className="container" style={{ padding: '8rem 1rem' }}>
            <div className="glass-panel w-full animate-float" style={{ maxWidth: '600px', margin: '0 auto' }}>
                <div className="flex-center flex-col gap-4 text-center">

                    {/* Avatar */}
                    {/* Avatar */}
                    <div style={{ position: 'relative' }}>
                        <div style={{
                            width: '100px',
                            height: '100px',
                            borderRadius: '50%',
                            background: photoUrl ? `url(${photoUrl}) center/cover` : 'var(--neon-cyan)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '3rem',
                            fontWeight: 'bold',
                            color: 'black',
                            boxShadow: '0 0 20px var(--neon-cyan-dim)',
                            border: '4px solid var(--glass-surface)'
                        }}>
                            {!photoUrl && profile.username[0].toUpperCase()}
                        </div>
                        {isEditing && (
                            <label style={{
                                position: 'absolute', bottom: 0, right: 0,
                                background: 'var(--primary-blue)', color: 'white',
                                borderRadius: '50%', width: '30px', height: '30px',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                cursor: 'pointer'
                            }}>
                                ✎
                                <input type="file" accept="image/*" onChange={handlePhotoUpload} style={{ display: 'none' }} />
                            </label>
                        )}
                    </div>

                    <h1 className="text-neon" style={{ margin: 0 }}>{profile.username.toUpperCase()}</h1>
                    <span className="badge badge-active">{profile.Role?.name || 'USER'}</span>

                    <button className="btn btn-secondary" onClick={() => isEditing ? handleSave() : setIsEditing(true)} style={{ marginTop: '1rem' }}>
                        {isEditing ? 'SAVE CHANGES' : 'EDIT PROFILE'}
                    </button>

                    <div className="w-full" style={{ marginTop: '2rem', textAlign: 'left' }}>
                        <div className="glass-card mb-4" style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <small style={{ color: 'var(--text-muted)', display: 'block' }}>EMAIL</small>
                                <span style={{ fontSize: '1.2rem', color: 'var(--text-main)' }}>{profile.email}</span>
                            </div>
                            {profile.isVerified ? (
                                <span style={{ color: '#10b981' }}>✓ VERIFIED</span>
                            ) : (
                                <span style={{ color: '#ef4444' }}>⚠ UNVERIFIED</span>
                            )}
                        </div>

                        <div className="glass-card mb-4" style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div className="w-full">
                                <small style={{ color: 'var(--text-muted)', display: 'block' }}>MOBILE</small>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        value={mobile}
                                        onChange={(e) => setMobile(e.target.value)}
                                        placeholder="+1 234 567 890"
                                        style={{ marginTop: '0.5rem' }}
                                    />
                                ) : (
                                    <span style={{ fontSize: '1.2rem', color: 'var(--text-main)' }}>{mobile || 'Not Set'}</span>
                                )}
                            </div>
                        </div>

                        <div className="glass-card mb-4">
                            <small style={{ color: 'var(--text-muted)', display: 'block' }}>MEMBER SINCE</small>
                            <span style={{ fontSize: '1.2rem', color: 'var(--text-main)' }}>
                                {profile.createdAt ? format(new Date(profile.createdAt), 'MMMM dd, yyyy') : 'N/A'}
                            </span>
                        </div>

                        <div className="flex-center gap-4 mb-4" style={{ justifyContent: 'space-between' }}>
                            <div className="glass-card w-full text-center">
                                <h2 style={{ fontSize: '2rem', justifyContent: 'center' }}>{profile.trustedContactsCount || 0}</h2>
                                <small>TRUSTED CONTACTS</small>
                            </div>
                            <div className="glass-card w-full text-center">
                                <h2 style={{ fontSize: '2rem', justifyContent: 'center' }}>{profile.beneficiariesCount || 0}</h2>
                                <small>BENEFICIARIES</small>
                            </div>
                        </div>

                        <div className="glass-card mb-4">
                            <small style={{ color: 'var(--text-muted)', display: 'block' }}>ACCOUNT ID</small>
                            <span style={{ fontFamily: 'monospace', color: 'var(--text-main)' }}>{profile.id}</span>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Profile;
