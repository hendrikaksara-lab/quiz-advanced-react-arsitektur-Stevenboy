import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { GlobalContext } from '../context/GlobalContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login, isAuthenticated } = useContext(GlobalContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/products');
        }
    }, [isAuthenticated, navigate]);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError(''); // Clear previous errors
        if (!email.includes('@')) {
            setError('Enter a valid email address.');
            return;
        }
        if (password.length < 4) {
            setError('Password must be at least 4 characters.');
            return;
        }

        login(email);
        navigate('/products');
    };

    return (
        <div className="login-screen">
            <div className="login-card">
                <span style={{ color: '#e05d25', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '1px' }}>WELCOME BACK</span>
                <h1 style={{ fontSize: '3.5rem', margin: '0.5rem 0 1rem', lineHeight: 1 }}>Sign in to your account</h1>
                <p style={{ color: '#666', marginBottom: '2rem' }}>Access your cart and continue shopping.</p>

                {error && <div className="error-box">{error}</div>}

                <form className="login-form" onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 800, marginBottom: '0.5rem', textTransform: 'uppercase' }}>Email Address</label>
                        <input
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 800, marginBottom: '0.5rem', textTransform: 'uppercase' }}>Password</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="signin-btn">
                        Sign In →
                    </button>
                </form>

                <p style={{ marginTop: '2.5rem', fontSize: '0.8rem', color: '#888', textAlign: 'center' }}>
                    Use any email + password (4+ chars) to sign in.
                </p>
            </div>
        </div>
    );
};

export default Login;
