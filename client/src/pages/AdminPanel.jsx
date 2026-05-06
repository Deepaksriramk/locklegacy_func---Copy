import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminPanel = () => {
    const [requests, setRequests] = useState([]);

    useEffect(() => {
        fetchRequests();
    }, []);

    const fetchRequests = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/verification/requests', {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setRequests(res.data);
        } catch (error) {
            console.error('Error fetching requests. Are you Admin?');
        }
    };

    const handleReview = async (id, status) => {
        const comment = prompt('Enter admin comments:');
        try {
            await axios.put(`http://localhost:5000/api/verification/review/${id}`,
                { status, adminComments: comment },
                { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
            );
            alert(`Request ${status}`);
            fetchRequests();
        } catch (error) {
            alert('Error updating request');
        }
    };

    return (
        <div className="container" style={{ padding: '2rem' }}>
            <h1>🛡 Admin Panel - Death Verification</h1>

            {requests.length === 0 ? <p>No pending verification requests.</p> : (
                <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
                    <thead>
                        <tr style={{ background: '#eee', textAlign: 'left' }}>
                            <th style={{ padding: '0.5rem' }}>ID</th>
                            <th style={{ padding: '0.5rem' }}>Submitted By</th>
                            <th style={{ padding: '0.5rem' }}>Target User</th>
                            <th style={{ padding: '0.5rem' }}>Status</th>
                            <th style={{ padding: '0.5rem' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {requests.map(req => (
                            <tr key={req.id} style={{ borderBottom: '1px solid #ddd' }}>
                                <td style={{ padding: '0.5rem' }}>{req.id}</td>
                                <td style={{ padding: '0.5rem' }}>{req.submittedBy}</td>
                                <td style={{ padding: '0.5rem' }}>{req.User?.username}</td>
                                <td style={{ padding: '0.5rem' }}>
                                    <span style={{
                                        padding: '0.2rem 0.5rem',
                                        borderRadius: '4px',
                                        background: req.status === 'verified' ? '#dcfce7' : req.status === 'rejected' ? '#fee2e2' : '#fef9c3'
                                    }}>
                                        {req.status}
                                    </span>
                                </td>
                                <td style={{ padding: '0.5rem' }}>
                                    {req.status === 'pending' && (
                                        <>
                                            <button
                                                onClick={() => handleReview(req.id, 'verified')}
                                                className="btn btn-primary"
                                                style={{ marginRight: '0.5rem', padding: '0.2rem 0.5rem', fontSize: '0.8rem' }}
                                            >
                                                Approve
                                            </button>
                                            <button
                                                onClick={() => handleReview(req.id, 'rejected')}
                                                className="btn btn-secondary"
                                                style={{ padding: '0.2rem 0.5rem', fontSize: '0.8rem', background: '#ef4444', color: 'white' }}
                                            >
                                                Reject
                                            </button>
                                        </>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default AdminPanel;
