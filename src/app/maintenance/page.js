'use client';

import React from 'react';

export default function MaintenancePage() {
    return (
        <html lang="en">
            <head>
                <title>Maintenance - Infliv</title>
            </head>
            <body style={{ margin: 0, padding: 0 }}>
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100vh',
                    textAlign: 'center',
                    backgroundColor: '#000',
                    color: '#fff',
                    fontFamily: 'Inter, sans-serif'
                }}>
                    <div style={{ marginBottom: '20px' }}>
                        <img src="/assets/images/logo/logo.png" alt="Infliv Logo" style={{ maxWidth: '200px' }} />
                    </div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>We'll be back soon!</h1>
                    <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 20px' }}>
                        Sorry for the inconvenience but we're performing some maintenance at the moment. If you need to you can always <a href="mailto:support@infliv.com" style={{ color: '#007bff', textDecoration: 'none' }}>contact us</a>, otherwise we'll be back online shortly!
                    </p>
                    <div style={{ marginTop: '30px', fontSize: '0.9rem', color: '#6c757d' }}>
                        &mdash; The Infliv Team
                    </div>
                </div>
            </body>
        </html>
    );
}
