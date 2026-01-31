import React, { useRef, useEffect, useState } from 'react';
import Webcam from 'react-webcam';
import * as cocoSsd from '@tensorflow-models/coco-ssd';
import '@tensorflow/tfjs';
import { FaceMesh, Results } from '@mediapipe/face_mesh';
import { Camera } from '@mediapipe/camera_utils';

interface Detection {
  bbox: [number, number, number, number];
  class: string;
  score: number;
}

interface CheatingAlert {
  type: 'face' | 'phone' | 'person' | 'book' | 'laptop' | 'tablet' | 'screen' | 'system';
  message: string;
  timestamp: Date;
  severity: 'low' | 'medium' | 'high';
}

const EnhancedCheatingDetector: React.FC = () => {
  const webcamRef = useRef<Webcam>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [model, setModel] = useState<cocoSsd.ObjectDetection | null>(null);
  const [faceMesh, setFaceMesh] = useState<FaceMesh | null>(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const [alerts, setAlerts] = useState<CheatingAlert[]>([]);
  const [detectionStats, setDetectionStats] = useState({
    faceDetected: true,
    multipleFaces: false,
    phoneDetected: false,
    bookDetected: false,
    laptopDetected: false,
    tabletDetected: false,
    multiplePersons: false,
  });

  // Suspicious objects to detect
  const suspiciousObjects = [
    'cell phone',
    'book',
    'laptop',
    'keyboard',
    'mouse',
    'tablet',
    'tv',
    'monitor',
  ];

  // Load TensorFlow COCO-SSD model for object detection
  useEffect(() => {
    const loadModel = async () => {
      try {
        console.log('Loading COCO-SSD model...');
        const loadedModel = await cocoSsd.load();
        setModel(loadedModel);
        console.log('COCO-SSD model loaded successfully');
      } catch (error) {
        console.error('Error loading model:', error);
        addAlert('system', 'Failed to load object detection model', 'high');
      }
    };

    loadModel();
  }, []);

  // Initialize MediaPipe Face Mesh
  useEffect(() => {
    const initializeFaceMesh = () => {
      const mesh = new FaceMesh({
        locateFile: (file) => {
          return `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`;
        },
      });

      mesh.setOptions({
        maxNumFaces: 5,
        refineLandmarks: true,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5,
      });

      mesh.onResults(onFaceMeshResults);
      setFaceMesh(mesh);
    };

    initializeFaceMesh();
  }, []);

  // Handle Face Mesh results
  const onFaceMeshResults = (results: Results) => {
    if (!results.multiFaceLandmarks) {
      setDetectionStats((prev) => ({ ...prev, faceDetected: false }));
      addAlert('face', 'No face detected! Please stay in frame.', 'high');
      return;
    }

    const numFaces = results.multiFaceLandmarks.length;

    if (numFaces === 0) {
      setDetectionStats((prev) => ({ ...prev, faceDetected: false, multipleFaces: false }));
      addAlert('face', 'Face not visible. Please stay in frame.', 'high');
    } else if (numFaces === 1) {
      setDetectionStats((prev) => ({ ...prev, faceDetected: true, multipleFaces: false }));

      // Check face orientation using landmarks
      const landmarks = results.multiFaceLandmarks[0];
      checkFaceOrientation(landmarks);
    } else {
      setDetectionStats((prev) => ({ ...prev, faceDetected: true, multipleFaces: true }));
      addAlert('face', `Multiple faces detected (${numFaces})! Only one person allowed.`, 'high');
    }
  };

  // Check if face is looking away from camera
  const checkFaceOrientation = (landmarks: any[]) => {
    // Simple check using nose and eye positions
    const noseTip = landmarks[1];
    const leftEye = landmarks[33];
    const rightEye = landmarks[263];

    const eyeDistance = Math.abs(leftEye.x - rightEye.x);
    const faceCenter = (leftEye.x + rightEye.x) / 2;
    const deviation = Math.abs(noseTip.x - faceCenter);

    // If nose deviates significantly from center, person is looking away
    if (deviation > eyeDistance * 0.3) {
      addAlert('face', 'Please look at the screen!', 'medium');
    }
  };

  // Add alert with deduplication
  const addAlert = (type: CheatingAlert['type'], message: string, severity: CheatingAlert['severity']) => {
    setAlerts((prev) => {
      const recentAlert = prev.find(
        (alert) =>
          alert.type === type &&
          alert.message === message &&
          Date.now() - alert.timestamp.getTime() < 5000 // Within last 5 seconds
      );

      if (recentAlert) return prev;

      const newAlert: CheatingAlert = {
        type,
        message,
        timestamp: new Date(),
        severity,
      };

      // Keep only last 50 alerts
      return [...prev.slice(-49), newAlert];
    });
  };

  // Detect objects in video frame
  const detectObjects = async () => {
    if (
      !model ||
      !webcamRef.current ||
      !webcamRef.current.video ||
      webcamRef.current.video.readyState !== 4
    ) {
      return;
    }

    const video = webcamRef.current.video;
    const predictions = await model.detect(video);

    // Process detections
    processDetections(predictions);

    // Draw detections on canvas
    drawDetections(predictions, video);
  };

  // Process detected objects
  const processDetections = (predictions: Detection[]) => {
    let phoneDetected = false;
    let bookDetected = false;
    let laptopDetected = false;
    let tabletDetected = false;
    let personCount = 0;

    predictions.forEach((prediction) => {
      const className = prediction.class.toLowerCase();

      // Count persons
      if (className === 'person') {
        personCount++;
      }

      // Check for suspicious objects
      if (className.includes('cell phone') || className.includes('phone')) {
        phoneDetected = true;
        addAlert('phone', 'Mobile phone detected! Please remove it from view.', 'high');
      }

      if (className.includes('book')) {
        bookDetected = true;
        addAlert('book', 'Book detected! Unauthorized material.', 'high');
      }

      if (className.includes('laptop')) {
        laptopDetected = true;
        addAlert('laptop', 'Laptop detected! Secondary device not allowed.', 'high');
      }

      if (className.includes('tablet')) {
        tabletDetected = true;
        addAlert('tablet', 'Tablet detected! Secondary device not allowed.', 'high');
      }

      if (className.includes('tv') || className.includes('monitor')) {
        addAlert('screen', 'Additional screen detected! Not allowed.', 'high');
      }

      if (className.includes('keyboard') && !className.includes('laptop')) {
        addAlert('laptop', 'External keyboard detected! Suspicious activity.', 'medium');
      }
    });

    // Update detection stats
    setDetectionStats((prev) => ({
      ...prev,
      phoneDetected,
      bookDetected,
      laptopDetected,
      tabletDetected,
      multiplePersons: personCount > 1,
    }));

    if (personCount > 1) {
      addAlert('person', `${personCount} persons detected! Only one allowed.`, 'high');
    }
  };

  // Draw bounding boxes on canvas
  const drawDetections = (predictions: Detection[], video: HTMLVideoElement) => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    predictions.forEach((prediction) => {
      const [x, y, width, height] = prediction.bbox;
      const className = prediction.class.toLowerCase();

      // Color code based on object type
      let color = '#00FF00'; // Default green
      if (suspiciousObjects.some(obj => className.includes(obj))) {
        color = '#FF0000'; // Red for suspicious objects
      }

      // Draw bounding box
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.strokeRect(x, y, width, height);

      // Draw label background
      ctx.fillStyle = color;
      ctx.fillRect(x, y - 25, width, 25);

      // Draw label text
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '16px Arial';
      ctx.fillText(
        `${prediction.class} ${Math.round(prediction.score * 100)}%`,
        x + 5,
        y - 7
      );
    });
  };

  // Main detection loop
  useEffect(() => {
    if (!isDetecting) return;

    const interval = setInterval(() => {
      detectObjects();
    }, 500); // Run detection every 500ms

    return () => clearInterval(interval);
  }, [isDetecting, model]);

  // Face detection loop
  useEffect(() => {
    if (!isDetecting || !faceMesh || !webcamRef.current?.video) return;

    const camera = new Camera(webcamRef.current.video, {
      onFrame: async () => {
        if (webcamRef.current?.video && faceMesh) {
          await faceMesh.send({ image: webcamRef.current.video });
        }
      },
      width: 640,
      height: 480,
    });

    camera.start();

    return () => {
      camera.stop();
    };
  }, [isDetecting, faceMesh]);

  const startDetection = () => {
    setIsDetecting(true);
    setAlerts([]);
  };

  const stopDetection = () => {
    setIsDetecting(false);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return '#dc2626';
      case 'medium': return '#f59e0b';
      case 'low': return '#3b82f6';
      default: return '#6b7280';
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>
        Enhanced Anti-Cheat Detection System
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        {/* Video Feed */}
        <div>
          <div style={{ position: 'relative', background: '#000', borderRadius: '8px', overflow: 'hidden' }}>
            <Webcam
              ref={webcamRef}
              audio={false}
              style={{ width: '100%', display: 'block' }}
              videoConstraints={{
                width: 640,
                height: 480,
                facingMode: 'user',
              }}
            />
            <canvas
              ref={canvasRef}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
              }}
            />
          </div>

          <div style={{ marginTop: '20px', textAlign: 'center' }}>
            {!isDetecting ? (
              <button
                onClick={startDetection}
                style={{
                  padding: '12px 30px',
                  fontSize: '16px',
                  backgroundColor: '#10b981',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                }}
              >
                Start Monitoring
              </button>
            ) : (
              <button
                onClick={stopDetection}
                style={{
                  padding: '12px 30px',
                  fontSize: '16px',
                  backgroundColor: '#ef4444',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                }}
              >
                Stop Monitoring
              </button>
            )}
          </div>
        </div>

        {/* Detection Status */}
        <div>
          <div style={{ background: '#f3f4f6', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
            <h2 style={{ marginBottom: '15px' }}>Detection Status</h2>
            <div style={{ display: 'grid', gap: '10px' }}>
              <StatusItem
                label="Face Detected"
                status={detectionStats.faceDetected}
              />
              <StatusItem
                label="Multiple Faces"
                status={detectionStats.multipleFaces}
                inverted
              />
              <StatusItem
                label="Phone Detected"
                status={detectionStats.phoneDetected}
                inverted
              />
              <StatusItem
                label="Book Detected"
                status={detectionStats.bookDetected}
                inverted
              />
              <StatusItem
                label="Laptop Detected"
                status={detectionStats.laptopDetected}
                inverted
              />
              <StatusItem
                label="Tablet Detected"
                status={detectionStats.tabletDetected}
                inverted
              />
              <StatusItem
                label="Multiple Persons"
                status={detectionStats.multiplePersons}
                inverted
              />
            </div>
          </div>

          {/* Alerts Log */}
          <div style={{ background: '#f3f4f6', padding: '20px', borderRadius: '8px', maxHeight: '400px', overflow: 'auto' }}>
            <h2 style={{ marginBottom: '15px' }}>Alert Log</h2>
            {alerts.length === 0 ? (
              <p style={{ color: '#6b7280' }}>No alerts yet. Monitoring will begin when you start detection.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: '10px' }}>
                {alerts.slice(-10).reverse().map((alert, index) => (
                  <div
                    key={index}
                    style={{
                      padding: '12px',
                      borderRadius: '6px',
                      borderLeft: `4px solid ${getSeverityColor(alert.severity)}`,
                      background: 'white',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                      <span style={{ fontWeight: 'bold', textTransform: 'capitalize' }}>
                        {alert.type}
                      </span>
                      <span style={{ fontSize: '12px', color: '#6b7280' }}>
                        {alert.timestamp.toLocaleTimeString()}
                      </span>
                    </div>
                    <p style={{ margin: 0, fontSize: '14px' }}>{alert.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Detection Info */}
      <div style={{ background: '#eff6ff', padding: '20px', borderRadius: '8px', marginTop: '20px' }}>
        <h3 style={{ marginBottom: '10px' }}>Detection Capabilities</h3>
        <ul style={{ margin: 0, paddingLeft: '20px' }}>
          <li>✅ Face detection and tracking</li>
          <li>✅ Multiple face detection</li>
          <li>✅ Face orientation monitoring (looking away detection)</li>
          <li>✅ Mobile phone detection</li>
          <li>✅ Book and study material detection</li>
          <li>✅ Secondary device detection (laptops, tablets, monitors)</li>
          <li>✅ Multiple person detection</li>
          <li>✅ Real-time alerts and logging</li>
        </ul>
      </div>
    </div>
  );
};

// Helper component for status display
const StatusItem: React.FC<{ label: string; status: boolean; inverted?: boolean }> = ({
  label,
  status,
  inverted = false
}) => {
  const isGood = inverted ? !status : status;
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '10px',
      background: 'white',
      borderRadius: '6px',
    }}>
      <span>{label}</span>
      <span style={{
        padding: '4px 12px',
        borderRadius: '12px',
        fontSize: '12px',
        fontWeight: 'bold',
        background: isGood ? '#d1fae5' : '#fee2e2',
        color: isGood ? '#065f46' : '#991b1b',
      }}>
        {status ? 'YES' : 'NO'}
      </span>
    </div>
  );
};

export default EnhancedCheatingDetector;
