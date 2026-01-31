import React from 'react';
import Head from 'next/head';
import dynamic from 'next/dynamic';
import Link from 'next/link';

// Import the detector component dynamically to avoid SSR issues with webcam
const EnhancedCheatingDetector = dynamic(
  () => import('../components/EnhancedCheatingDetector'),
  { ssr: false }
);

import { useRouter } from 'next/router';

export default function Demo() {
  const router = useRouter();

  const handleCompleteDemo = () => {
    try {
      // Update session
      const currentUser = JSON.parse(localStorage.getItem('antiCheat_currentUser') || '{}');
      if (currentUser.email) {
        currentUser.demoCompleted = true;
        localStorage.setItem('antiCheat_currentUser', JSON.stringify(currentUser));

        // Update in users array as well to persist
        const users = JSON.parse(localStorage.getItem('antiCheat_users') || '[]');
        const updatedUsers = users.map((u: any) =>
          u.email === currentUser.email ? { ...u, demoCompleted: true } : u
        );
        localStorage.setItem('antiCheat_users', JSON.stringify(updatedUsers));
      }
      router.push('/dashboard');
    } catch (e) {
      console.error(e);
      // Fallback
      router.push('/dashboard');
    }
  };

  return (
    <>
      <Head>
        <title>Demo - Enhanced Anti-Cheat Detection</title>
        <meta name="description" content="Try the enhanced anti-cheat detection system" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main style={{ minHeight: '100vh', background: '#f9fafb' }}>
        {/* Navigation */}
        <nav style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px 50px',
          background: 'white',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        }}>
          <Link href="/" style={{
            margin: 0,
            fontSize: '24px',
            color: '#667eea',
            textDecoration: 'none',
            fontWeight: 'bold',
          }}>
            AntiCheat Pro
          </Link>
          <div style={{ display: 'flex', gap: '20px' }}>
            <Link href="/" style={{ color: '#667eea', textDecoration: 'none' }}>Home</Link>
            <Link href="/login" style={{ color: '#667eea', textDecoration: 'none' }}>Login</Link>
          </div>
        </nav>

        {/* Demo Info Banner */}
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: '30px 50px',
          color: 'white',
          textAlign: 'center',
        }}>
          <h1 style={{ fontSize: '36px', marginBottom: '10px' }}>
            Live Detection Demo
          </h1>
          <p style={{ fontSize: '18px', margin: 0, opacity: 0.9 }}>
            Experience the power of AI-driven exam monitoring
          </p>
        </div>

        {/* Instructions */}
        <div style={{
          maxWidth: '1400px',
          margin: '30px auto',
          padding: '0 20px',
        }}>
          <div style={{
            background: '#fef3c7',
            border: '2px solid #fbbf24',
            borderRadius: '8px',
            padding: '20px',
            marginBottom: '30px',
          }}>
            <h3 style={{ marginTop: 0, color: '#92400e' }}>📋 Instructions</h3>
            <ul style={{ marginBottom: 0, color: '#92400e' }}>
              <li>Click "Start Monitoring" to begin detection</li>
              <li>Allow camera access when prompted</li>
              <li>Try bringing a phone, book, or other objects into view</li>
              <li>Move your face around or look away to test face tracking</li>
              <li>Watch the alerts panel for real-time notifications</li>
            </ul>
          </div>

          {/* Main Detector Component */}
          <EnhancedCheatingDetector />

          {/* Completion Section */}
          <div style={{
            marginTop: '40px',
            textAlign: 'center',
            padding: '40px',
            background: 'white',
            borderRadius: '12px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
          }}>
            <h2 style={{ color: '#1f2937', marginTop: 0 }}>Ready to take your exam?</h2>
            <p style={{ color: '#6b7280', marginBottom: '25px', fontSize: '1.1em' }}>
              Now that you understand how the proctoring system works, you can proceed to your dashboard.
            </p>
            <button
              onClick={handleCompleteDemo}
              style={{
                padding: '15px 40px',
                fontSize: '18px',
                background: '#10b981',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 'bold',
                cursor: 'pointer',
                boxShadow: '0 4px 6px rgba(16, 185, 129, 0.3)',
                transition: 'transform 0.2s',
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              Check Dashboard &rarr;
            </button>
          </div>

          {/* Additional Info */}
          <div style={{
            marginTop: '30px',
            padding: '20px',
            background: 'white',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          }}>
            <h3 style={{ marginTop: 0 }}>🔒 Privacy Notice</h3>
            <p style={{ color: '#6b7280', lineHeight: '1.6' }}>
              All detection and analysis happens entirely in your browser using client-side JavaScript
              and TensorFlow.js. No video or images are uploaded to any server. Your camera feed stays
              on your device and is never transmitted over the internet. We take your privacy seriously.
            </p>
          </div>

          <div style={{
            marginTop: '20px',
            padding: '20px',
            background: 'white',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            marginBottom: '50px'
          }}>
            <h3 style={{ marginTop: 0 }}>🎯 What Gets Detected</h3>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '15px',
            }}>
              <InfoBox title="Mobile Devices" items={['Cell phones', 'Smartphones', 'Tablets']} />
              <InfoBox title="Study Materials" items={['Books', 'Notebooks', 'Papers']} />
              <InfoBox title="Electronic Devices" items={['Laptops', 'Monitors', 'TVs', 'Keyboards']} />
              <InfoBox title="People & Behavior" items={['Multiple faces', 'Face orientation', 'Person count']} />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

const InfoBox: React.FC<{ title: string; items: string[] }> = ({ title, items }) => (
  <div style={{
    padding: '15px',
    background: '#f9fafb',
    borderRadius: '6px',
  }}>
    <h4 style={{ marginTop: 0, marginBottom: '10px', color: '#1f2937' }}>{title}</h4>
    <ul style={{ margin: 0, paddingLeft: '20px', color: '#6b7280' }}>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  </div>
);
