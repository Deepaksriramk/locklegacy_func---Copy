import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DigitalWill = () => {
    const [will, setWill] = useState({ content: '', lastMessage: '' });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchWill();
    }, []);

    const fetchWill = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/will', {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setWill({ content: res.data.content || '', lastMessage: res.data.lastMessage || '' });
        } catch (error) {
            console.error('Error fetching will');
        }
    };

    const handleSave = async () => {
        setLoading(true);
        try {
            await axios.put('http://localhost:5000/api/will', will, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            alert('Digital Will saved successfully!');
        } catch (error) {
            alert('Error saving will');
        }
        setLoading(false);
    };

    return (
        <div className="glass-panel animate-float" style={{ maxWidth: '800px', margin: '4rem auto' }}>
            <h1 className="text-cyan">📜 DIGITAL WILL EDITOR</h1>
            <p style={{ letterSpacing: '1px' }}>LEAVE INSTRUCTIONS AND A FINAL MESSAGE FOR YOUR LOVED ONES.</p>

            <div className="form-group">
                <label>LEGAL/ASSET INSTRUCTIONS</label>
                <textarea
                    rows="10"
                    value={will.content}
                    onChange={(e) => setWill({ ...will, content: e.target.value })}
                    placeholder="I hereby declare..."
                    style={{ width: '100%', resize: 'vertical' }}
                />
            </div>

            <div className="form-group">
                <label>FINAL MESSAGE (EMOTIONAL)</label>
                <textarea
                    rows="5"
                    value={will.lastMessage}
                    onChange={(e) => setWill({ ...will, lastMessage: e.target.value })}
                    placeholder="To my family..."
                    style={{ width: '100%', resize: 'vertical' }}
                />
            </div>

            <button onClick={handleSave} className="btn btn-primary w-full" disabled={loading}>
                {loading ? 'SAVING WILL...' : 'SAVE WILL'}
            </button>
        </div>
    );
};

export default DigitalWill;
