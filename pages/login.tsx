import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('demo@anticheat.com');
  const [password, setPassword] = useState('demo123');
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulate login
    setTimeout(() => {
      // Check hardcoded demo user
      if (email === 'demo@anticheat.com' && password === 'demo123') {
        const demoUser = { name: 'Demo User', email: 'demo@anticheat.com', demoCompleted: true };
        localStorage.setItem('antiCheat_currentUser', JSON.stringify(demoUser));
        setLoading(false);
        router.push('/dashboard');
        return;
      }

      // Check registered users in localStorage
      const existingUsers = JSON.parse(localStorage.getItem('antiCheat_users') || '[]');
      const user = existingUsers.find((u: any) => u.email === email && u.password === password);

      if (user) {
        // Remove password from session
        const { password, ...userSession } = user;
        localStorage.setItem('antiCheat_currentUser', JSON.stringify(userSession));

        setLoading(false);

        // Redirect logic based on demo completion
        if (user.demoCompleted) {
          router.push('/dashboard');
        } else {
          router.push('/demo');
        }
      } else {
        setError('Invalid email or password');
        setLoading(false);
      }
    }, 1000);
  };

  return (
    <>
      <Head>
        <title>Login - Anti-Cheat Platform</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      }}>
        <div style={{
          background: 'white',
          padding: '40px',
          borderRadius: '12px',
          boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
          width: '100%',
          maxWidth: '400px',
        }}>
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <h1 style={{ fontSize: '32px', marginBottom: '10px', color: '#1f2937' }}>
              Welcome Back
            </h1>
            <p style={{ color: '#6b7280', margin: 0 }}>
              Sign in to access your exams
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {error && (
              <div style={{
                background: '#fee2e2',
                color: '#dc2626',
                padding: '10px',
                borderRadius: '6px',
                marginBottom: '20px',
                fontSize: '14px'
              }}>
                {error}
              </div>
            )}
            <div style={{ marginBottom: '20px' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                color: '#374151',
                fontWeight: '500',
              }}>
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '16px',
                  boxSizing: 'border-box',
                }}
                required
              />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                color: '#374151',
                fontWeight: '500',
              }}>
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '16px',
                  boxSizing: 'border-box',
                }}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '12px',
                background: '#667eea',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.7 : 1,
              }}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div style={{
            marginTop: '20px',
            textAlign: 'center',
            color: '#6b7280',
          }}>
            <p>
              Don't have an account?{' '}
              <Link href="/signup" style={{ color: '#667eea', textDecoration: 'none', fontWeight: 'bold' }}>
                Sign Up
              </Link>
            </p>
            <div style={{ marginTop: '10px' }}>
              <Link href="/" style={{ color: '#667eea', textDecoration: 'none' }}>
                ← Back to Home
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
