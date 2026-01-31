# 🚀 Quick Start Guide

## Get Started in 5 Minutes!

### Prerequisites
- Node.js 16+ installed ([Download](https://nodejs.org/))
- A webcam
- Modern web browser (Chrome recommended)

---

## Installation (3 steps)

### 1️⃣ Install Dependencies
```bash
cd anti-cheat-app-enhanced
npm install
```
⏱️ Takes 2-3 minutes

### 2️⃣ Create Environment File
```bash
cp .env.example .env.local
```
✅ You can use default values for now

### 3️⃣ Start the App
```bash
npm run dev
```
✅ Server starts on http://localhost:3000

---

## First Run

### Try the Demo
1. Open http://localhost:3000
2. Click **"Try Demo"**
3. Click **"Start Monitoring"**
4. Allow camera access
5. Wait 3-5 seconds for AI models to load

### Test Detection
- 📱 Show your phone → Alert!
- 📚 Hold up a book → Alert!
- 👤 Have someone else enter frame → Alert!
- 👁️ Look away from screen → Alert!

---

## What You'll See

### Detection Status Panel
Real-time indicators showing:
- ✅ Face detected
- ❌ Phone detected
- ❌ Book detected
- ✅ Single person
- etc.

### Alert Log
Live feed of all detections:
- 🔴 HIGH severity (unauthorized devices)
- 🟠 MEDIUM severity (behavior issues)
- 🔵 LOW severity (info messages)

### Video Feed
Your webcam with:
- 🟢 Green boxes = normal objects
- 🔴 Red boxes = suspicious objects
- Confidence percentages

---

## Demo Credentials

For the login page:
```
Email: demo@anticheat.com
Password: demo123
```

---

## Troubleshooting

### Camera not working?
- Check browser permissions
- Close other apps using camera
- Try Chrome/Firefox

### Models not loading?
- Wait 10 seconds
- Check internet connection
- Refresh the page

### Port 3000 in use?
```bash
PORT=3001 npm run dev
```

---

## Next Steps

1. ✅ Test all detection features
2. ✅ Read [FEATURES.md](./FEATURES.md) for details
3. ✅ Check [SETUP.md](./SETUP.md) for advanced configuration
4. ✅ See [README.md](./README.md) for complete documentation

---

## Need Help?

- 📖 Read the documentation
- 🐛 Check browser console (F12)
- 💬 Open an issue on GitHub

---

## What Makes This Special?

### 🎯 Enhanced Detection
- Face tracking
- Mobile phone detection (NEW!)
- Book detection (NEW!)
- Laptop/tablet detection (NEW!)
- Multiple person detection

### 🔒 Privacy First
- All processing on-device
- No video upload
- No cloud processing
- GDPR compliant

### ⚡ High Performance
- Real-time detection
- Optimized AI models
- Low resource usage
- Works offline (after initial load)

---

**Ready to secure your exams? Start now!** 🎓

```bash
npm run dev
```
