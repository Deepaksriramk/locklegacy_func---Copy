import React, { useState, useEffect } from 'react';
import axios from 'axios';


const TrustedContacts = () => {
    const [activeTab, setActiveTab] = useState('list'); // 'list', 'add', 'requests'
    const [contacts, setContacts] = useState([]);
    const [requests, setRequests] = useState([]);
    const [newContact, setNewContact] = useState({ contactEmail: '', relationship: '', accessLevel: 'notify_only' });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchContacts();
        fetchRequests();
    }, []);

    const fetchContacts = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/contacts', {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setContacts(res.data);
        } catch (error) {
            console.error('Error fetching contacts');
        }
    };

    const fetchRequests = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/contacts/requests', {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setRequests(res.data);
        } catch (error) {
            console.error('Error fetching requests');
        }
    };

    const handleAdd = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post('http://localhost:5000/api/contacts', newContact, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setNewContact({ contactEmail: '', relationship: '', accessLevel: 'notify_only' });
            alert('Approval link sent to trusted contact! They must accept to be added.');
            setActiveTab('list');
            fetchContacts();
        } catch (error) {
            alert('Error adding contact');
        }
        setLoading(false);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Revoke access for this contact?')) return;
        try {
            await axios.delete(`http://localhost:5000/api/contacts/${id}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            fetchContacts();
        } catch (error) {
            alert('Error removing contact');
        }
    };

    const handleResponse = async (id, status) => {
        try {
            await axios.put(`http://localhost:5000/api/contacts/requests/${id}`, { status }, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            fetchRequests();
            fetchContacts(); // In case we accepted one
        } catch (error) {
            alert('Error updating request');
        }
    };

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <div className="flex-center flex-col mb-8 text-center">
                <h1>TRUSTED CONTACTS</h1>
                <p>MANAGE ENTITIES AUTHORIZED TO ACCESS YOUR LEGACY.</p>

                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                    <button
                        className={`btn ${activeTab === 'list' ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => setActiveTab('list')}
                        style={{ minWidth: 'fit-content' }}
                    >
                        MY CONTACTS
                    </button>
                    <button
                        className={`btn ${activeTab === 'add' ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => setActiveTab('add')}
                        style={{ minWidth: 'fit-content' }}
                    >
                        ADD NEW ENTITY
                    </button>
                    <button
                        className={`btn ${activeTab === 'requests' ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => setActiveTab('requests')}
                        style={{ minWidth: 'fit-content' }}
                    >
                        INCOMING REQUESTS {requests.length > 0 && `(${requests.length})`}
                    </button>
                </div>
            </div>

            {activeTab === 'add' && (
                <div className="glass-panel animate-float" style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
                        <h2 className="text-cyan" style={{ margin: 0 }}>INITIATE TRUST PROTOCOL</h2>
                        {'contacts' in navigator && (
                            <button
                                type="button"
                                className="btn btn-secondary"
                                style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
                                onClick={async () => {
                                    try {
                                        const props = ['name', 'email'];
                                        const opts = { multiple: false };
                                        const contacts = await navigator.contacts.select(props, opts);
                                        if (contacts.length) {
                                            const contact = contacts[0];
                                            setNewContact(prev => ({
                                                ...prev,
                                                contactEmail: contact.email ? contact.email[0] : '',
                                                relationship: contact.name ? contact.name[0] : ''
                                            }));
                                        }
                                    } catch (ex) {
                                        console.log('Contact import failed', ex);
                                        alert('Contact Sync Failed: Feature may not be supported on this device or permission denied.');
                                    }
                                }}
                            >
                                📱 IMPORT CONTACT
                            </button>
                        )}
                    </div>
                    <form onSubmit={handleAdd} className="flex-col gap-4">
                        <div className="form-group">
                            <label>ENTITY EMAIL DESTINATION</label>
                            <input
                                type="email"
                                placeholder="ENTER EMAIL ADDRESS"
                                value={newContact.contactEmail}
                                onChange={e => setNewContact({ ...newContact, contactEmail: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>RELATIONSHIP DESIGNATION</label>
                            <input
                                type="text"
                                placeholder="E.G. SPOUSE, LEGAL COUNSEL"
                                value={newContact.relationship}
                                onChange={e => setNewContact({ ...newContact, relationship: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>ACCESS CLEARANCE LEVEL</label>
                            <select
                                value={newContact.accessLevel}
                                onChange={e => setNewContact({ ...newContact, accessLevel: e.target.value })}
                                style={{
                                    width: '100%',
                                    padding: '1rem',
                                    background: 'rgba(0,0,0,0.4)',
                                    border: '1px solid var(--glass-border)',
                                    color: 'var(--text-main)',
                                    borderRadius: '0.5rem'
                                }}
                            >
                                <option value="notify_only">NOTIFY ONLY (LEVEL 1)</option>
                                <option value="partial">PARTIAL ACCESS (LEVEL 2)</option>
                                <option value="full">FULL ACCESS (LEVEL 3)</option>
                            </select>
                        </div>
                        <button type="submit" className="btn btn-primary w-full" disabled={loading}>
                            {loading ? 'SENDING VERIFICATION...' : 'SEND VERIFICATION LINK'}
                        </button>
                    </form>
                </div>
            )}

            {activeTab === 'list' && (
                <div className="grid-cols-3">
                    {contacts.length === 0 && <p style={{ gridColumn: '1/-1', textAlign: 'center' }}>NO ACTIVE TRUSTED ENTITIES FOUND.</p>}
                    {contacts.map(c => (
                        <div key={c.id} className="glass-card">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                                <h3 className="word-break" style={{ margin: 0, color: 'var(--text-main)' }}>{c.contactEmail}</h3>
                                <span className={`badge ${c.status === 'accepted' ? 'badge-active' : 'badge-pending'}`}>
                                    {c.status}
                                </span>
                            </div>
                            <p className="mb-4">RELATION: <span className="" style={{ color: 'var(--text-main)' }}>{c.relationship}</span></p>
                            <p className="mb-4">ACCESS: <span className="text-cyan">{c.accessLevel.toUpperCase()}</span></p>
                            <button onClick={() => handleDelete(c.id)} className="btn btn-secondary w-full" style={{ marginTop: 'auto', borderColor: 'var(--text-muted)' }}>
                                REVOKE ACCESS
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {activeTab === 'requests' && (
                <div className="grid-cols-3">
                    {requests.length === 0 && <p style={{ gridColumn: '1/-1', textAlign: 'center' }}>NO PENDING INCOMING REQUESTS.</p>}
                    {requests.map(r => (
                        <div key={r.id} className="glass-card" style={{ borderColor: 'var(--neon-violet)' }}>
                            <h3 style={{ color: 'var(--neon-violet)' }}>INCOMING REQUEST</h3>
                            <p className="mb-4">FROM: <span className="" style={{ color: 'var(--text-main)' }}>{r.User ? r.User.email : 'Unknown User'}</span></p>
                            <p className="mb-4">ACCESS OFFERED: <span className="" style={{ color: 'var(--text-main)' }}>{r.accessLevel}</span></p>
                            <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
                                <button onClick={() => handleResponse(r.id, 'accepted')} className="btn btn-primary w-full">ACCEPT</button>
                                <button onClick={() => handleResponse(r.id, 'rejected')} className="btn btn-secondary w-full">REJECT</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default TrustedContacts;
