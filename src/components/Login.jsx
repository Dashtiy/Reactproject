import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const navigate = useNavigate();

    function handleLogin(e) {
        e.preventDefault();
        setError('');

        const storedUsername = localStorage.getItem('username');
        const storedPassword = localStorage.getItem('password');

        if (!storedUsername || !storedPassword) {
            setError('No registered account found. Please register first.');
            return;
        }

        if (username.trim() === storedUsername && password === storedPassword) {
            localStorage.setItem('isLoggedIn', 'true');
            navigate('/game');
        } else {
            setError('Incorrect username or password.');
        }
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
                    Player Login
                </h2>
                <p style={{ color: '#9ca3af', fontSize: '0.9rem', marginBottom: '20px' }}>
                    Log in with your registered credentials to access the minigame.
                </p>

                <form onSubmit={handleLogin}>
                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '6px', fontWeight: 'bold' }}>
                            Username
                        </label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter your username"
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

                    <div style={{ marginBottom: '18px' }}>
                        <label style={{ display: 'block', marginBottom: '6px', fontWeight: 'bold' }}>
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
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

                    {error && (
                        <p style={{ color: '#ef4444', fontSize: '0.9rem', marginBottom: '14px' }}>
                            {error}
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
                        Log In &amp; Launch Game
                    </button>
                </form>

                <p style={{ marginTop: '18px', textAlign: 'center', fontSize: '0.9rem', color: '#9ca3af' }}>
                    Don&apos;t have an account yet?{' '}
                    <Link to="/register" style={{ color: '#06b6d4', textDecoration: 'none' }}>
                        Register here
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Login;