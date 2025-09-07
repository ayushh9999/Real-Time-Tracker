# 🔧 Detailed Setup Instructions

This document provides step-by-step instructions for setting up the Real-Time Location Tracker application.

## 📋 System Requirements

### Minimum Requirements
- **Operating System**: Windows 10+, macOS 10.14+, or Linux (Ubuntu 18.04+)
- **Node.js**: Version 14.0.0 or higher
- **RAM**: 512 MB available memory
- **Storage**: 50 MB free space
- **Internet**: Stable connection for map tiles

### Recommended Requirements
- **Node.js**: Version 18.0.0 or higher
- **RAM**: 1 GB available memory
- **Browser**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

## 🛠️ Step-by-Step Installation

### Step 1: Install Node.js

#### Windows
1. Go to [nodejs.org](https://nodejs.org/)
2. Download the LTS version (recommended)
3. Run the installer and follow the setup wizard
4. Verify installation:
   ```cmd
   node --version
   npm --version
   ```

#### macOS
```bash
# Using Homebrew (recommended)
brew install node

# Or download from nodejs.org
```

#### Linux (Ubuntu/Debian)
```bash
# Update package index
sudo apt update

# Install Node.js
sudo apt install nodejs npm

# Verify installation
node --version
npm --version
```

### Step 2: Download the Project

#### Option A: Git Clone (Recommended)
```bash
# Clone the repository
git clone https://github.com/ayushh9999/Real-Time-Tracker.git

# Navigate to project directory
cd Real-Time-Tracker
```

#### Option B: Download ZIP
1. Go to the GitHub repository
2. Click "Code" → "Download ZIP"
3. Extract the ZIP file
4. Open terminal/command prompt in the extracted folder

### Step 3: Install Dependencies

```bash
# Install all required packages
npm install

# This will install:
# - express (web framework)
# - socket.io (real-time communication)
# - ejs (templating engine)
# - nodemon (development tool)
```

### Step 4: Verify Installation

Check that all dependencies are installed:
```bash
# Check installed packages
npm list

# Should show something like:
# ├── ejs@3.1.10
# ├── express@5.1.0
# ├── socket.io@4.8.1
# └── nodemon@3.0.0
```

### Step 5: Start the Application

#### Production Mode
```bash
npm start
```

#### Development Mode (Auto-restart on changes)
```bash
npm run dev
```

You should see:
```
Server is running on http://localhost:3000
```

### Step 6: Test the Application

1. Open your web browser
2. Go to `http://localhost:3000`
3. Allow location access when prompted
4. You should see a map with your location

## 🌐 Network Configuration

### Local Network Access

To allow other devices on your network to access the app:

1. **Find your local IP address:**

   **Windows:**
   ```cmd
   ipconfig
   ```
   Look for "IPv4 Address" under your active network adapter.

   **macOS/Linux:**
   ```bash
   ifconfig
   ```
   Look for "inet" under your active network interface.

2. **Update server configuration:**
   
   Edit `app.js` and modify the server listen line:
   ```javascript
   // Change from:
   server.listen(PORT, () => {
   
   // To:
   server.listen(PORT, '0.0.0.0', () => {
   ```

3. **Share the URL:**
   ```
   http://YOUR_IP_ADDRESS:3000
   ```

### Firewall Configuration

#### Windows
1. Open Windows Defender Firewall
2. Click "Allow an app or feature through Windows Defender Firewall"
3. Click "Change Settings" → "Allow another app"
4. Browse to your Node.js installation
5. Add both Private and Public networks

#### macOS
```bash
# Allow incoming connections on port 3000
sudo pfctl -f /etc/pf.conf
```

#### Linux (Ubuntu)
```bash
# Allow port 3000
sudo ufw allow 3000
```

## 🔧 Troubleshooting Common Issues

### Issue 1: "npm: command not found"
**Solution:** Node.js/npm not properly installed
- Reinstall Node.js from [nodejs.org](https://nodejs.org/)
- Restart your terminal/command prompt
- Verify with `node --version`

### Issue 2: "Permission denied" errors
**Solution:** Fix npm permissions
```bash
# macOS/Linux
sudo chown -R $(whoami) ~/.npm

# Windows (Run as Administrator)
npm install -g npm@latest
```

### Issue 3: Port 3000 already in use
**Solution:** Use a different port
```bash
# Set custom port
PORT=3001 npm start

# Or edit app.js to change default port
const PORT = process.env.PORT || 3001;
```

### Issue 4: Map not loading
**Possible causes and solutions:**
- **No internet connection:** Check your connection
- **Firewall blocking:** Configure firewall settings
- **Ad blocker:** Disable ad blockers for localhost
- **Browser cache:** Clear cache and reload

### Issue 5: Geolocation not working
**Solutions:**
- **HTTPS required:** Use `https://` in production
- **Location disabled:** Enable location services
- **Browser permissions:** Allow location access
- **Incognito mode:** Try regular browsing mode

### Issue 6: Dependencies installation fails
**Solutions:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Use npm ci for exact dependency versions
npm ci
```

## 🔄 Development Setup

### Hot Reload Development
```bash
# Install nodemon globally (optional)
npm install -g nodemon

# Start with auto-reload
npm run dev
```

### Code Editing Recommendations
- **VS Code** with extensions:
  - Node.js Extension Pack
  - Live Server
  - Prettier
  - ESLint

### Browser Developer Tools
- **Chrome DevTools**: F12 or Ctrl+Shift+I
- **Console tab**: View JavaScript errors
- **Network tab**: Monitor Socket.IO connections
- **Application tab**: Check geolocation permissions

## 📱 Mobile Testing

### Local Testing
1. Ensure mobile device is on same WiFi network
2. Use your computer's IP address: `http://192.168.1.XXX:3000`
3. Accept location permissions on mobile browser

### Mobile Browser Compatibility
- ✅ **Chrome Mobile**: Full support
- ✅ **Safari Mobile**: Full support
- ✅ **Firefox Mobile**: Full support
- ⚠️ **Opera Mobile**: Limited WebSocket support
- ❌ **Internet Explorer Mobile**: Not supported

## 🚀 Performance Optimization

### For Large Numbers of Users
```javascript
// In app.js, add connection limits
io.engine.generateId = () => {
    return "custom-id-" + Math.random();
};

// Limit connections per IP
const rateLimit = require("express-rate-limit");
app.use(rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
}));
```

### Memory Management
```javascript
// Clean up old markers periodically
setInterval(() => {
    // Remove inactive users after 5 minutes
    Object.keys(markers).forEach(id => {
        if (Date.now() - lastActivity[id] > 300000) {
            delete markers[id];
        }
    });
}, 60000);
```

## 📚 Additional Resources

- [Node.js Documentation](https://nodejs.org/docs/)
- [Express.js Guide](https://expressjs.com/en/guide/)
- [Socket.IO Documentation](https://socket.io/docs/)
- [Leaflet.js Tutorials](https://leafletjs.com/examples.html)
- [MDN Geolocation API](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API)

## 💬 Getting Help

If you encounter issues not covered here:

1. **Check the main README.md** for general information
2. **Search existing issues** on GitHub
3. **Create a new issue** with:
   - Operating system and version
   - Node.js version (`node --version`)
   - Browser and version
   - Complete error messages
   - Steps to reproduce the problem

---

Happy coding! 🎉
