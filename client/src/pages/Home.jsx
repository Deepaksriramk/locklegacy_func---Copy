import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="min-h-screen flex-center flex-col" style={{ textAlign: 'center', padding: '1rem' }}>
            <div className="glass-panel" style={{ maxWidth: '800px', padding: '4rem 2rem' }}>
                <h1 className="animate-float" style={{ animationDuration: '8s' }}>LEGACY LOCK</h1>
                <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
                    SECURE YOUR DIGITAL LEGACY FOR THE FUTURE.<br />
                </p>
                <div className="space-x-4">
                    <Link to="/login" className="btn btn-primary">ACCESS VAULT</Link>
                    <Link to="/register" className="btn" style={{ border: '1px solid var(--neon-violet)', color: 'var(--neon-violet)' }}>
                        REGISTER ID
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Home;
