import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Register() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const navigate = useNavigate();

    // Password & username requirement checks
    const hasMinUsername = username.trim().length >= 3;
    const hasMinLength = password.length >= 8;
    const hasSymbol = /[^A-Za-z0-9]/.test(password);

    function handleRegister(e) {
        e.preventDefault();
        setError('');

        if (!hasMinUsername) {
            setError('Username must be at least 3 characters long.');
            return;
        }

        if (!hasMinLength || !hasSymbol) {
            setError('Password must be at least 8 characters and include at least one symbol.');
            return;
        }

        // Save username and password separately in localStorage
        localStorage.setItem('username', username.trim());
        localStorage.setItem('password', password);
        localStorage.removeItem('isLoggedIn');

        setSuccess(true);
        setTimeout(() => {
            navigate('/login');
        }, 1200);
    }

    return (
        <div style={{ padding: '30px 20px', maxWidth: '460px', margin: '0 auto', color: '#fff' }}>
            <div
                style={{
                    background: '#0d1117',
                    border: '1px solid #06b6d4',
                    borderRadius: '10px',
                    padding: '28px'
                }}
            >
                <h2 style={{ marginTop: 0, marginBottom: '8px', color: '#06b6d4' }}>
                    Player Registration
                </h2>
                <p style={{ color: '#9ca3af', fontSize: '0.9rem', marginBottom: '20px' }}>
                    Create your credentials to unlock the Crypto Market Cap minigame.
                </p>

                <form onSubmit={handleRegister}>
                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '6px', fontWeight: 'bold' }}>
                            Username
                        </label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter a username"
                            style={{
                                width: '100%',
                                padding: '10px',
                                borderRadius: '6px',
                                border: '1px solid #333',
                                background: '#05050a',
                                color: '#fff',
                                boxSizing: 'border-box'
                            }}
                        />
                    </div>

                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '6px', fontWeight: 'bold' }}>
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter a strong password"
                            style={{
                                width: '100%',
                                padding: '10px',
                                borderRadius: '6px',
                                border: '1px solid #333',
                                background: '#05050a',
                                color: '#fff',
                                boxSizing: 'border-box'
                            }}
                        />
                    </div>

                    {/* Live Validation Checklist */}
                    <div
                        style={{
                            background: '#05050a',
                            border: '1px solid #222',
                            borderRadius: '6px',
                            padding: '10px 14px',
                            marginBottom: '18px',
                            fontSize: '0.85rem'
                        }}
                    >
                        <p style={{ margin: '4px 0', color: hasMinUsername ? '#10b981' : '#9ca3af' }}>
                            {hasMinUsername ? '✓' : '•'} Username at least 3 characters
                        </p>
                        <p style={{ margin: '4px 0', color: hasMinLength ? '#10b981' : '#9ca3af' }}>
                            {hasMinLength ? '✓' : '•'} Password at least 8 characters
                        </p>
                        <p style={{ margin: '4px 0', color: hasSymbol ? '#10b981' : '#9ca3af' }}>
                            {hasSymbol ? '✓' : '•'} Password contains at least 1 symbol (!@#$%^&*)
                        </p>
                    </div>

                    {error && (
                        <p style={{ color: '#ef4444', fontSize: '0.9rem', marginBottom: '14px' }}>
                            {error}
                        </p>
                    )}

                    {success && (
                        <p style={{ color: '#10b981', fontSize: '0.9rem', marginBottom: '14px' }}>
                            Credentials saved to localStorage! Redirecting to login...
                        </p>
                    )}

                    <button
                        type="submit"
                        style={{
                            width: '100%',
                            padding: '11px',
                            background: '#06b6d4',
                            color: '#05050a',
                            border: 'none',
                            borderRadius: '6px',
                            fontWeight: 'bold',
                            cursor: 'pointer'
                        }}
                    >
                        Register Account
                    </button>
                </form>

                <p style={{ marginTop: '18px', textAlign: 'center', fontSize: '0.9rem', color: '#9ca3af' }}>
                    Already have an account?{' '}
                    <Link to="/login" style={{ color: '#06b6d4', textDecoration: 'none' }}>
                        Log in here
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Register;