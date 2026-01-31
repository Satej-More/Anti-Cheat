import React from 'react';
import Link from 'next/link';
import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head>
        <title>Enhanced Anti-Cheat Exam Platform</title>
        <meta name="description" content="AI-powered exam monitoring with advanced cheating detection" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        {/* Navigation */}
        <nav style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px 50px',
          color: 'white',
        }}>
          <h2 style={{ margin: 0, fontSize: '24px' }}>AntiCheat Pro</h2>
          <div style={{ display: 'flex', gap: '20px' }}>
            <Link href="/demo" style={{ color: 'white', textDecoration: 'none' }}>Demo</Link>
            <Link href="/login" style={{ color: 'white', textDecoration: 'none' }}>Login</Link>
          </div>
        </nav>

        {/* Hero Section */}
        <div style={{
          textAlign: 'center',
          padding: '100px 20px',
          color: 'white',
        }}>
          <h1 style={{
            fontSize: '56px',
            marginBottom: '20px',
            fontWeight: 'bold',
          }}>
            Enhanced Anti-Cheat Exam Platform
          </h1>
          <p style={{
            fontSize: '24px',
            marginBottom: '40px',
            opacity: 0.9,
          }}>
            AI-Powered Monitoring with Advanced Object & Mobile Detection
          </p>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
            <Link href="/demo" style={{
              padding: '15px 40px',
              fontSize: '18px',
              backgroundColor: 'white',
              color: '#667eea',
              border: 'none',
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: 'bold',
              display: 'inline-block',
            }}>
              Try Demo
            </Link>
            <Link href="/login" style={{
              padding: '15px 40px',
              fontSize: '18px',
              backgroundColor: 'transparent',
              color: 'white',
              border: '2px solid white',
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: 'bold',
              display: 'inline-block',
            }}>
              Get Started
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <div style={{
          background: 'white',
          padding: '80px 50px',
        }}>
          <h2 style={{
            textAlign: 'center',
            fontSize: '42px',
            marginBottom: '60px',
            color: '#1f2937',
          }}>
            Advanced Detection Features
          </h2>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '30px',
            maxWidth: '1200px',
            margin: '0 auto',
          }}>
            <FeatureCard
              icon="👤"
              title="Face Detection"
              description="Real-time face tracking with orientation monitoring to ensure test-taker is looking at the screen"
            />
            <FeatureCard
              icon="📱"
              title="Mobile Phone Detection"
              description="Advanced AI detects mobile phones and smartphones in the exam environment"
            />
            <FeatureCard
              icon="📚"
              title="Material Detection"
              description="Identifies unauthorized books, notes, and study materials during the exam"
            />
            <FeatureCard
              icon="💻"
              title="Device Detection"
              description="Detects secondary devices like laptops, tablets, and additional monitors"
            />
            <FeatureCard
              icon="👥"
              title="Multiple Person Alert"
              description="Alerts when multiple people are detected in the exam frame"
            />
            <FeatureCard
              icon="🎯"
              title="Real-time Alerts"
              description="Instant notifications for any suspicious activity with severity levels"
            />
            <FeatureCard
              icon="📊"
              title="Activity Logging"
              description="Comprehensive log of all detected events with timestamps"
            />
            <FeatureCard
              icon="🔒"
              title="Secure & Private"
              description="All detection happens on-device, no video is sent to servers"
            />
            <FeatureCard
              icon="⚡"
              title="High Performance"
              description="Optimized AI models for fast, real-time detection without lag"
            />
          </div>
        </div>

        {/* How It Works Section */}
        <div style={{
          background: '#f9fafb',
          padding: '80px 50px',
        }}>
          <h2 style={{
            textAlign: 'center',
            fontSize: '42px',
            marginBottom: '60px',
            color: '#1f2937',
          }}>
            How It Works
          </h2>
          
          <div style={{
            maxWidth: '800px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '30px',
          }}>
            <Step
              number="1"
              title="Setup & Permission"
              description="Student logs in and grants camera access. System performs initial environment check."
            />
            <Step
              number="2"
              title="Start Exam"
              description="Once exam begins, AI monitoring activates automatically with face and object detection."
            />
            <Step
              number="3"
              title="Continuous Monitoring"
              description="System continuously monitors for faces, phones, books, secondary devices, and suspicious behavior."
            />
            <Step
              number="4"
              title="Alert & Log"
              description="Any violations are immediately flagged, logged with timestamps, and reported to administrators."
            />
          </div>
        </div>

        {/* Technology Section */}
        <div style={{
          background: 'white',
          padding: '80px 50px',
        }}>
          <h2 style={{
            textAlign: 'center',
            fontSize: '42px',
            marginBottom: '30px',
            color: '#1f2937',
          }}>
            Powered by Advanced AI
          </h2>
          <p style={{
            textAlign: 'center',
            fontSize: '18px',
            color: '#6b7280',
            marginBottom: '60px',
            maxWidth: '700px',
            margin: '0 auto 60px',
          }}>
            Our system uses state-of-the-art machine learning models for accurate, real-time detection
          </p>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '30px',
            maxWidth: '1000px',
            margin: '0 auto',
          }}>
            <TechCard
              title="MediaPipe Face Mesh"
              description="Google's face detection for tracking facial landmarks and orientation"
            />
            <TechCard
              title="TensorFlow.js"
              description="Browser-based machine learning for object detection"
            />
            <TechCard
              title="COCO-SSD Model"
              description="Pre-trained model detecting 90+ object types including phones, books, laptops"
            />
            <TechCard
              title="Real-time Processing"
              description="All detection happens locally in the browser for privacy and speed"
            />
          </div>
        </div>

        {/* CTA Section */}
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: '80px 50px',
          textAlign: 'center',
          color: 'white',
        }}>
          <h2 style={{ fontSize: '42px', marginBottom: '20px' }}>
            Ready to Secure Your Exams?
          </h2>
          <p style={{ fontSize: '20px', marginBottom: '40px', opacity: 0.9 }}>
            Try our demo to see the enhanced detection in action
          </p>
          <Link href="/demo" style={{
            padding: '15px 40px',
            fontSize: '18px',
            backgroundColor: 'white',
            color: '#667eea',
            border: 'none',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: 'bold',
            display: 'inline-block',
          }}>
            Launch Demo
          </Link>
        </div>

        {/* Footer */}
        <footer style={{
          background: '#1f2937',
          padding: '40px 50px',
          textAlign: 'center',
          color: 'white',
        }}>
          <p style={{ margin: 0 }}>
            © 2025 Enhanced Anti-Cheat Platform. Built with Next.js, TensorFlow.js, and MediaPipe.
          </p>
          <p style={{ margin: '10px 0 0', opacity: 0.7 }}>
            All detection happens on-device. No video data is sent to servers.
          </p>
        </footer>
      </main>
    </>
  );
}

const FeatureCard: React.FC<{ icon: string; title: string; description: string }> = ({ 
  icon, 
  title, 
  description 
}) => (
  <div style={{
    padding: '30px',
    background: '#f9fafb',
    borderRadius: '12px',
    textAlign: 'center',
    transition: 'transform 0.3s',
  }}>
    <div style={{ fontSize: '48px', marginBottom: '15px' }}>{icon}</div>
    <h3 style={{ fontSize: '20px', marginBottom: '10px', color: '#1f2937' }}>{title}</h3>
    <p style={{ color: '#6b7280', margin: 0, lineHeight: '1.6' }}>{description}</p>
  </div>
);

const Step: React.FC<{ number: string; title: string; description: string }> = ({ 
  number, 
  title, 
  description 
}) => (
  <div style={{
    display: 'flex',
    gap: '20px',
    alignItems: 'flex-start',
  }}>
    <div style={{
      width: '60px',
      height: '60px',
      borderRadius: '50%',
      background: '#667eea',
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '24px',
      fontWeight: 'bold',
      flexShrink: 0,
    }}>
      {number}
    </div>
    <div>
      <h3 style={{ fontSize: '24px', marginBottom: '10px', color: '#1f2937' }}>{title}</h3>
      <p style={{ color: '#6b7280', margin: 0, lineHeight: '1.6' }}>{description}</p>
    </div>
  </div>
);

const TechCard: React.FC<{ title: string; description: string }> = ({ title, description }) => (
  <div style={{
    padding: '25px',
    background: '#f9fafb',
    borderRadius: '8px',
    borderLeft: '4px solid #667eea',
  }}>
    <h4 style={{ fontSize: '18px', marginBottom: '10px', color: '#1f2937' }}>{title}</h4>
    <p style={{ color: '#6b7280', margin: 0, fontSize: '14px', lineHeight: '1.5' }}>{description}</p>
  </div>
);
