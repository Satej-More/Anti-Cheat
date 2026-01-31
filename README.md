# Enhanced Anti-Cheat Exam Platform 🚀

An advanced AI-powered exam monitoring system with enhanced object detection capabilities including mobile phones, books, laptops, and other digital devices.

![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## 🌟 Enhanced Features

This is an enhanced version of the original anti-cheat app with the following new capabilities:

### Original Features
- ✅ Real-time face detection and tracking
- ✅ Face orientation monitoring
- ✅ Multiple face detection
- ✅ On-device processing (privacy-focused)

### 🆕 New Enhanced Features
- 📱 **Mobile Phone Detection** - Detects cell phones and smartphones
- 📚 **Study Material Detection** - Identifies books, notebooks, and papers
- 💻 **Secondary Device Detection** - Detects laptops, tablets, monitors, and TVs
- ⌨️ **Peripheral Detection** - Identifies keyboards and mice
- 👥 **Advanced Person Counting** - Tracks multiple persons in frame
- 📊 **Enhanced Alert System** - Severity-based alerts (low, medium, high)
- 📝 **Comprehensive Logging** - Detailed timestamp-based activity logs
- 🎯 **Real-time Visualization** - Live bounding boxes around detected objects

## 🧠 AI Technology Stack

### Face Detection
- **MediaPipe Face Mesh** by Google
  - 468 facial landmarks tracking
  - Real-time face orientation detection
  - Multi-face support (up to 5 faces)

### Object Detection
- **TensorFlow.js** - Browser-based machine learning
- **COCO-SSD Model** - Pre-trained object detection
  - Detects 90+ object classes
  - Real-time inference
  - Optimized for web browsers

### Detected Objects
The system can detect the following categories:
1. **Mobile Devices**: Cell phones, smartphones, tablets
2. **Computers**: Laptops, keyboards, mice
3. **Displays**: TVs, monitors, additional screens
4. **Study Materials**: Books, notebooks
5. **People**: Person detection and counting

## 🚀 Quick Start

### Prerequisites
- Node.js 16.x or higher
- npm or yarn
- Modern web browser with WebRTC support
- Webcam

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd anti-cheat-app-enhanced
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env.local
```

4. Configure environment variables in `.env.local`:
```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:5000/api
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here
JWT_SECRET=your-jwt-secret-here
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📖 Usage Guide

### Testing the Demo

1. Navigate to the **Demo** page from the home page
2. Click **"Start Monitoring"** to activate detection
3. Allow camera access when prompted
4. Try the following tests:
   - Bring a mobile phone into view
   - Show a book or notebook
   - Place a laptop or tablet in frame
   - Have another person enter the frame
   - Look away from the screen
   - Move out of frame completely

### Detection Capabilities

#### Face Detection
- Tracks facial landmarks in real-time
- Monitors face orientation (looking away detection)
- Detects when face leaves the frame
- Alerts on multiple faces

#### Object Detection
- Scans video frame every 500ms
- Draws bounding boxes around detected objects
- Color-coded boxes:
  - 🟢 Green: Normal objects
  - 🔴 Red: Suspicious/unauthorized objects
- Confidence scores displayed

#### Alert System
- **High Severity** (Red): Unauthorized devices, multiple persons, no face
- **Medium Severity** (Orange): Face orientation issues, peripheral devices
- **Low Severity** (Blue): Information alerts

## 🏗️ Project Structure

```
anti-cheat-app-enhanced/
├── components/
│   └── EnhancedCheatingDetector.tsx  # Main detection component
├── pages/
│   ├── index.tsx                     # Landing page
│   ├── demo.tsx                      # Live demo page
│   ├── login.tsx                     # Authentication page
│   ├── dashboard.tsx                 # Student dashboard
│   └── _app.tsx                      # Next.js app wrapper
├── styles/
│   └── globals.css                   # Global styles
├── package.json                      # Dependencies
├── tsconfig.json                     # TypeScript config
├── next.config.js                    # Next.js config
└── README.md                         # This file
```

## 🔧 Configuration

### Detection Sensitivity

You can adjust detection parameters in `EnhancedCheatingDetector.tsx`:

```typescript
// Face Mesh options
maxNumFaces: 5,                    // Maximum faces to detect
minDetectionConfidence: 0.5,       // Face detection threshold
minTrackingConfidence: 0.5,        // Face tracking threshold

// Object detection interval
detectObjects() // Runs every 500ms
```

### Suspicious Objects List

Customize the objects to monitor in the component:

```typescript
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
```

## 🔒 Privacy & Security

- **On-Device Processing**: All AI processing happens in the browser
- **No Video Upload**: Video stream never leaves the user's device
- **No Server Storage**: No frames or recordings are sent to servers
- **Local Inference**: TensorFlow.js runs entirely client-side
- **Secure Authentication**: JWT-based auth (when backend connected)

## 📊 Performance

- **Detection Speed**: ~500ms per frame analysis
- **Face Tracking**: Real-time at 30 FPS
- **Model Loading**: ~3-5 seconds on first load (cached afterwards)
- **Memory Usage**: ~200-300 MB (depends on video resolution)
- **Browser Compatibility**: Chrome, Firefox, Safari, Edge (latest versions)

## 🛠️ Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
npm test         # Run tests
```

### Adding New Detection Types

1. Update the COCO-SSD model detection logic
2. Add new object classes to `suspiciousObjects` array
3. Implement new alert types in `processDetections()`
4. Update UI to display new detection stats

### Testing

```bash
npm test
```

## 🌐 Browser Support

| Browser | Version | Support |
|---------|---------|---------|
| Chrome  | 90+     | ✅ Full |
| Firefox | 88+     | ✅ Full |
| Safari  | 14+     | ✅ Full |
| Edge    | 90+     | ✅ Full |

## 📦 Dependencies

### Core
- Next.js 13.4+
- React 18.2+
- TypeScript 5.1+

### AI/ML
- TensorFlow.js 4.11+
- @tensorflow-models/coco-ssd 2.2+
- MediaPipe Face Mesh 0.4+

### UI/UX
- react-webcam 7.1+

## 🐛 Known Issues

1. **Safari Video Constraints**: Some older Safari versions may have webcam issues
2. **Model Loading**: First load may take 3-5 seconds for model download
3. **Mobile Browsers**: Limited support on iOS Safari (WebRTC restrictions)

## 🚧 Roadmap

- [ ] Add audio analysis for suspicious conversations
- [ ] Implement screen sharing detection
- [ ] Add eye-tracking for reading detection
- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Export violation reports as PDF
- [ ] Mobile app version (React Native)
- [ ] Browser extension version

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Original project by [prathamesh-mutkure](https://github.com/prathamesh-mutkure/anti-cheat-app-web)
- Google MediaPipe team for face detection
- TensorFlow.js team for browser ML capabilities
- COCO dataset team for pre-trained models

## 📞 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Contact: [your-email@example.com]

## 📸 Screenshots

### Landing Page
![Landing Page](screenshots/landing.png)

### Live Detection
![Detection Demo](screenshots/demo.png)

### Alert System
![Alerts](screenshots/alerts.png)

---

**Note**: This is an enhanced version with improved object detection capabilities. The original project focused primarily on face detection, while this version adds comprehensive device and material detection using advanced ML models.

Built with ❤️ using Next.js, TensorFlow.js, and MediaPipe
