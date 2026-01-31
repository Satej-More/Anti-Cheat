import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<{ name: string } | null>(null);

  useEffect(() => {
    // Check authentication
    const currentUser = JSON.parse(localStorage.getItem('antiCheat_currentUser') || '{}');

    if (!currentUser.email) {
      router.push('/login');
      return;
    }

    if (!currentUser.demoCompleted) {
      alert('Please complete the proctoring demo before accessing the dashboard.');
      router.push('/demo');
      return;
    }

    setUser(currentUser);
  }, []);

  const exams = [
    {
      id: 1,
      title: 'Mathematics Final Exam',
      date: '2025-02-15',
      time: '10:00 AM',
      duration: '2 hours',
      status: 'available',
    },
    {
      id: 2,
      title: 'Computer Science Midterm',
      date: '2025-02-20',
      time: '2:00 PM',
      duration: '1.5 hours',
      status: 'available',
    },
    {
      id: 3,
      title: 'Physics Quiz',
      date: '2025-01-28',
      time: '11:00 AM',
      duration: '45 minutes',
      status: 'available',
    },
  ];

  return (
    <>
      <Head>
        <title>Dashboard - Anti-Cheat Platform</title>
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
          <h2 style={{
            margin: 0,
            fontSize: '24px',
            color: '#667eea',
          }}>
            AntiCheat Pro
          </h2>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <Link href="/demo" style={{ color: '#667eea', textDecoration: 'none' }}>
              Demo
            </Link>
            <div style={{
              padding: '8px 16px',
              background: '#667eea',
              color: 'white',
              borderRadius: '6px',
              fontSize: '14px',
            }}>
              Student
            </div>
          </div>
        </nav>

        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '40px 20px',
        }}>
          <h1 style={{ fontSize: '36px', marginBottom: '30px', color: '#1f2937' }}>
            My Exams
          </h1>

          <div style={{
            display: 'grid',
            gap: '20px',
          }}>
            {exams.map((exam) => (
              <div
                key={exam.id}
                style={{
                  background: 'white',
                  padding: '30px',
                  borderRadius: '12px',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <h3 style={{
                    fontSize: '24px',
                    marginBottom: '10px',
                    color: '#1f2937',
                  }}>
                    {exam.title}
                  </h3>
                  <div style={{
                    display: 'flex',
                    gap: '20px',
                    color: '#6b7280',
                    fontSize: '14px',
                  }}>
                    <span>📅 {exam.date}</span>
                    <span>🕐 {exam.time}</span>
                    <span>⏱️ {exam.duration}</span>
                  </div>
                </div>
                <div>
                  {exam.status === 'available' ? (
                    <Link
                      href={`/exam?type=${exam.id === 1 ? 'math' : exam.id === 2 ? 'cs' : 'physics'}`}
                      style={{
                        padding: '12px 30px',
                        background: '#10b981',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        textDecoration: 'none',
                        fontWeight: 'bold',
                        display: 'inline-block',
                      }}
                    >
                      Start Exam
                    </Link>
                  ) : (
                    <div style={{
                      padding: '12px 30px',
                      background: '#e5e7eb',
                      color: '#6b7280',
                      borderRadius: '8px',
                      fontWeight: 'bold',
                    }}>
                      Not Available
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div style={{
            marginTop: '30px',
            padding: '20px',
            background: '#eff6ff',
            borderRadius: '8px',
            border: '2px solid #3b82f6',
          }}>
            <h3 style={{ marginTop: 0, color: '#1e40af' }}>
              ℹ️ Before Starting Your Exam
            </h3>
            <ul style={{ color: '#1e40af', marginBottom: 0 }}>
              <li>Ensure you have a stable internet connection</li>
              <li>Find a quiet, well-lit space</li>
              <li>Remove all unauthorized materials from your desk</li>
              <li>Make sure your camera is working properly</li>
              <li>Only one person should be in the frame during the exam</li>
            </ul>
          </div>
        </div>
      </main>
    </>
  );
}
