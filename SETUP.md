# Setup Guide - Enhanced Anti-Cheat Platform

## Complete Installation & Setup Instructions

### System Requirements

#### Minimum Requirements
- **OS**: Windows 10/11, macOS 10.15+, or Linux (Ubuntu 20.04+)
- **Node.js**: Version 16.x or higher
- **RAM**: 4GB minimum
- **Browser**: Chrome 90+, Firefox 88+, Safari 14+, or Edge 90+
- **Webcam**: Any USB or built-in webcam with 720p or higher

#### Recommended Requirements
- **RAM**: 8GB or more
- **CPU**: Multi-core processor (4+ cores)
- **Webcam**: 1080p camera for better detection
- **Internet**: Stable connection for model downloads

---

## Step-by-Step Setup

### 1. Install Node.js

#### Windows
1. Download Node.js from [nodejs.org](https://nodejs.org/)
2. Run the installer
3. Verify installation:
   ```bash
   node --version
   npm --version
   ```

#### macOS
```bash
# Using Homebrew
brew install node

# Verify
node --version
npm --version
```

#### Linux (Ubuntu/Debian)
```bash
# Update package list
sudo apt update

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify
node --version
npm --version
```

### 2. Clone or Download the Project

#### Option A: Using Git
```bash
git clone <repository-url>
cd anti-cheat-app-enhanced
```

#### Option B: Download ZIP
1. Download the project ZIP file
2. Extract to your desired location
3. Open terminal in that directory

### 3. Install Project Dependencies

```bash
# Navigate to project directory
cd anti-cheat-app-enhanced

# Install dependencies (this may take 3-5 minutes)
npm install
```

**Note**: If you encounter errors during installation, try:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### 4. Configure Environment Variables

```bash
# Copy the example environment file
cp .env.example .env.local
```

Edit `.env.local` with your preferred text editor:

```env
# Backend API URL (if you have a backend)
NEXT_PUBLIC_BACKEND_URL=http://localhost:5000/api

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=generate-a-random-secret-key-here

# JWT Secret (for authentication)
JWT_SECRET=generate-another-random-secret-key
```

**Generating Secrets**: Run this command to generate random secrets:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 5. Run the Development Server

```bash
# Start the development server
npm run dev
```

You should see output like:
```
ready - started server on 0.0.0.0:3000, url: http://localhost:3000
```

### 6. Access the Application

Open your web browser and navigate to:
- **Main App**: http://localhost:3000
- **Demo Page**: http://localhost:3000/demo
- **Login**: http://localhost:3000/login

---

## First Time Usage

### Testing the Demo

1. Go to http://localhost:3000
2. Click "Try Demo" button
3. Click "Start Monitoring"
4. Allow camera access when prompted by your browser
5. Wait 3-5 seconds for AI models to load
6. Test detection by:
   - Showing your phone to the camera
   - Holding a book in view
   - Moving your face around
   - Looking away from screen

### Demo Credentials (for login page)
- **Email**: demo@anticheat.com
- **Password**: demo123

---

## Troubleshooting

### Issue: "Module not found" errors

**Solution**:
```bash
# Reinstall dependencies
npm install

# If that doesn't work
rm -rf node_modules package-lock.json
npm install
```

### Issue: Camera not working

**Solutions**:
1. Check browser permissions (Settings → Privacy → Camera)
2. Ensure no other app is using the camera
3. Try a different browser
4. Restart your browser
5. For Firefox: check `about:permissions`

### Issue: Models not loading

**Solutions**:
1. Check internet connection (models download on first run)
2. Clear browser cache
3. Wait a few more seconds (large models take time)
4. Check browser console for errors (F12)

### Issue: "Permission denied" errors

**Solution**:
```bash
# macOS/Linux: Fix permissions
sudo chown -R $USER:$USER .
chmod -R 755 .
```

### Issue: Port 3000 already in use

**Solution**:
```bash
# Use a different port
PORT=3001 npm run dev

# Or kill the process using port 3000
# macOS/Linux:
lsof -ti:3000 | xargs kill -9

# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Issue: Webcam shows black screen

**Solutions**:
1. Ensure good lighting
2. Check camera drivers are updated
3. Try external webcam if using laptop camera
4. Restart browser
5. Grant explicit camera permissions

---

## Building for Production

### Create Production Build

```bash
# Build the application
npm run build

# Start production server
npm start
```

### Deploy to Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts to deploy

### Deploy to Other Platforms

#### Netlify
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `.next`

#### Docker
```dockerfile
# Create Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t anti-cheat-app .
docker run -p 3000:3000 anti-cheat-app
```

---

## Browser Configuration

### Chrome
1. Go to `chrome://settings/content/camera`
2. Allow camera access
3. Add http://localhost:3000 to allowed sites

### Firefox
1. Go to `about:permissions`
2. Find localhost:3000
3. Set camera to "Allow"

### Safari
1. Safari → Preferences → Websites → Camera
2. Allow access for localhost

---

## Performance Optimization

### For Better Detection Performance

1. **Use Chrome**: Best TensorFlow.js performance
2. **Good Lighting**: Improves face detection accuracy
3. **Close Other Apps**: Free up RAM and CPU
4. **Stable Position**: Keep camera stable for better tracking
5. **Higher Resolution**: Use 1080p camera if available

### For Lower-End Systems

Edit `EnhancedCheatingDetector.tsx`:
```typescript
// Reduce detection frequency
const interval = setInterval(() => {
  detectObjects();
}, 1000); // Changed from 500ms to 1000ms

// Lower video resolution
videoConstraints={{
  width: 480,  // Changed from 640
  height: 360, // Changed from 480
  facingMode: 'user',
}}
```

---

## Testing Checklist

Before using in production, test:

- [ ] Face detection works correctly
- [ ] Phone detection triggers alerts
- [ ] Book detection works
- [ ] Multiple people trigger warnings
- [ ] Looking away is detected
- [ ] Face leaving frame is detected
- [ ] Alerts are logged properly
- [ ] UI is responsive
- [ ] Works in target browsers
- [ ] Performance is acceptable

---

## Getting Help

### Resources
- **Documentation**: See README.md
- **GitHub Issues**: Report bugs and issues
- **Browser Console**: Press F12 to see error messages

### Common Commands Reference

```bash
# Start development
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Run tests
npm test

# Clear cache and reinstall
rm -rf node_modules package-lock.json .next
npm install
```

---

## Next Steps

After successful setup:

1. ✅ Customize detection parameters
2. ✅ Add your own branding
3. ✅ Connect to backend API (optional)
4. ✅ Set up user authentication
5. ✅ Configure exam schedules
6. ✅ Test with real users
7. ✅ Deploy to production

---

## Security Recommendations

For production use:

1. **HTTPS**: Always use HTTPS in production
2. **Environment Variables**: Never commit `.env.local`
3. **API Keys**: Use secure API keys
4. **Authentication**: Implement proper user authentication
5. **Rate Limiting**: Add rate limiting to prevent abuse
6. **Monitoring**: Set up error monitoring (Sentry, etc.)

---

**Setup Complete!** 🎉

Your enhanced anti-cheat platform is now ready to use. Visit http://localhost:3000 to get started!
