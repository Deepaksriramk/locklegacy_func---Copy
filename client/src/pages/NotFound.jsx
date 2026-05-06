import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <div className="min-h-screen flex-center flex-col">
            <h1>404 - Page Not Found</h1>
            <Link to="/" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>Go back home</Link>
        </div>
    );
};

export default NotFound;
